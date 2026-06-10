import Link from 'next/link';
import { notFound } from 'next/navigation';
import db from '@/lib/db';
import TranslationViewer from '@/components/TranslationViewer';
import DeleteButton from '@/components/DeleteButton';

export const dynamic = 'force-dynamic';

export default async function DocumentPage({ params }) {
  const { id } = await params;
  const doc = db.prepare('SELECT * FROM documents WHERE id = ?').get(id);
  if (!doc) notFound();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3">
        <Link href="/" className="text-gray-400 hover:text-gray-700 text-sm flex-shrink-0">
          ← 목록
        </Link>
        <h1 className="font-semibold text-gray-900 truncate flex-1">{doc.title}</h1>
        <span className="text-xs text-gray-400 flex-shrink-0">
          {new Date(doc.created_at).toLocaleDateString('ko-KR')}
        </span>
        <DeleteButton docId={doc.id} />
      </header>

      {doc.source_image && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-3">
          <p className="text-xs font-medium text-amber-700 mb-2">원본 이미지</p>
          <img
            src={doc.source_image}
            alt="원본 손글씨"
            className="max-h-40 rounded border border-amber-200"
          />
        </div>
      )}

      <TranslationViewer
        originalFr={doc.original_fr}
        translatedEn={doc.translated_en}
        translatedKo={doc.translated_ko}
      />
    </div>
  );
}
