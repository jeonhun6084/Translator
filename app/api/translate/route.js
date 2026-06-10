import { NextResponse } from 'next/server';
import { mkdir, writeFile } from 'fs/promises';
import path from 'path';
import { randomUUID } from 'crypto';
import { translateFrenchToKorean, performOCR } from '@/lib/translate';
import { extractTextFromFile } from '@/lib/extract';
import db from '@/lib/db';

export async function POST(request) {
  try {
    const contentType = request.headers.get('content-type') || '';
    let frenchText, inputType = 'text', ocrRaw = null, sourceImage = null;

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      const file = formData.get('file');
      inputType = formData.get('type') || 'file';

      if (!file) return NextResponse.json({ error: '파일이 없습니다' }, { status: 400 });

      const buffer = Buffer.from(await file.arrayBuffer());

      if (inputType === 'handwriting' || file.type?.startsWith('image/')) {
        // 이미지 파일로 저장
        const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
        await mkdir(uploadsDir, { recursive: true });
        const ext = file.type?.includes('png') ? '.png' : file.type?.includes('webp') ? '.webp' : '.jpg';
        const filename = `${randomUUID()}${ext}`;
        await writeFile(path.join(uploadsDir, filename), buffer);
        sourceImage = `/uploads/${filename}`;

        // OCR
        ocrRaw = await performOCR(buffer);
        frenchText = ocrRaw;
      } else {
        frenchText = await extractTextFromFile(buffer, file.name?.toLowerCase() || '');
      }
    } else {
      const body = await request.json();
      frenchText = body.text;
      inputType = body.inputType || 'text';
    }

    if (!frenchText?.trim()) {
      return NextResponse.json({ error: '텍스트가 없습니다' }, { status: 400 });
    }

    const translation = await translateFrenchToKorean(frenchText);
    const title = (translation.translated_ko?.slice(0, 40) || frenchText.slice(0, 40)).trim();

    const result = db.prepare(`
      INSERT INTO documents (title, input_type, source_image, ocr_raw, original_fr, translated_en, translated_ko, tags)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      title, inputType, sourceImage, ocrRaw,
      translation.original_fr, translation.translated_en, translation.translated_ko,
      '[]'
    );

    const doc = db.prepare('SELECT * FROM documents WHERE id = ?').get(result.lastInsertRowid);
    return NextResponse.json({ ...doc, tags: JSON.parse(doc.tags || '[]') }, { status: 201 });
  } catch (error) {
    console.error('Translation error:', error);
    return NextResponse.json({ error: error.message || '번역 오류' }, { status: 500 });
  }
}
