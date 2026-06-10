import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q');

  const rows = q
    ? db.prepare(`
        SELECT * FROM documents
        WHERE original_fr LIKE ? OR translated_en LIKE ? OR translated_ko LIKE ? OR title LIKE ?
        ORDER BY created_at DESC
      `).all(`%${q}%`, `%${q}%`, `%${q}%`, `%${q}%`)
    : db.prepare('SELECT * FROM documents ORDER BY created_at DESC').all();

  return NextResponse.json(rows.map(d => ({ ...d, tags: JSON.parse(d.tags || '[]') })));
}
