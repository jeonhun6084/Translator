import Link from 'next/link';
import db from '@/lib/db';

export const dynamic = 'force-dynamic';

const TYPE_ICONS = { text: '📝', file: '📄', handwriting: '✍️' };

export default async function Home({ searchParams }) {
  const params = await searchParams;
  const q = params?.q || '';

  const documents = q
    ? db.prepare(`
        SELECT * FROM documents
        WHERE original_fr LIKE ? OR translated_en LIKE ? OR translated_ko LIKE ? OR title LIKE ?
        ORDER BY created_at DESC
      `).all(`%${q}%`, `%${q}%`, `%${q}%`, `%${q}%`)
    : db.prepare('SELECT * FROM documents ORDER BY created_at DESC').all();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">번역 문서</h1>
        <Link
          href="/upload"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          + 새 번역
        </Link>
      </div>

      <form className="mb-6">
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="프랑스어, 영어, 한국어로 검색..."
          className="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </form>

      {documents.length === 0 ? (
        <div className="text-center py-24 text-gray-400">
          <p className="text-4xl mb-4">🇫🇷</p>
          <p className="text-lg font-medium mb-2">
            {q ? `"${q}" 검색 결과 없음` : '번역된 문서가 없습니다'}
          </p>
          {!q && (
            <Link href="/upload" className="text-blue-500 text-sm hover:underline">
              첫 번역 시작하기 →
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {documents.map(doc => (
            <Link
              key={doc.id}
              href={`/document/${doc.id}`}
              className="bg-white rounded-lg border border-gray-200 p-4 hover:border-blue-300 hover:shadow-sm transition-all block"
            >
              <div className="flex items-center justify-between mb-2">
                <span>{TYPE_ICONS[doc.input_type] || '📝'}</span>
                <span className="text-xs text-gray-400">
                  {new Date(doc.created_at).toLocaleDateString('ko-KR')}
                </span>
              </div>
              <p className="font-medium text-gray-900 text-sm mb-1 truncate">{doc.title}</p>
              <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                {doc.translated_ko?.slice(0, 120)}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
