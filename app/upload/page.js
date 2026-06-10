'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const TABS = [
  { key: 'text', label: '📝 텍스트' },
  { key: 'file', label: '📄 파일' },
  { key: 'handwriting', label: '✍️ 손글씨' },
];

export default function UploadPage() {
  const router = useRouter();
  const [tab, setTab] = useState('text');
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const canSubmit =
    (tab === 'text' && text.trim()) ||
    (tab === 'file' && file) ||
    (tab === 'handwriting' && image);

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      let res;
      if (tab === 'text') {
        res = await fetch('/api/translate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text, inputType: 'text' }),
        });
      } else {
        const fd = new FormData();
        fd.append('file', tab === 'file' ? file : image);
        fd.append('type', tab);
        res = await fetch('/api/translate', { method: 'POST', body: fd });
      }
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || '번역 실패');
      }
      const doc = await res.json();
      router.push(`/document/${doc.id}`);
    } catch (e) {
      setError(e.message);
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/" className="text-gray-400 hover:text-gray-700 text-sm">
          ← 목록
        </Link>
        <h1 className="text-xl font-bold text-gray-900">새 번역</h1>
      </div>

      <div className="flex border-b border-gray-200 mb-6">
        {TABS.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors ${
              tab === t.key
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'text' && (
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="프랑스어 텍스트를 입력하세요..."
          className="w-full h-56 border border-gray-200 rounded-lg px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        />
      )}

      {tab === 'file' && (
        <label
          htmlFor="file-input"
          className="flex flex-col items-center justify-center w-full h-44 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-400 transition-colors bg-white"
        >
          <input
            id="file-input"
            type="file"
            accept=".pdf,.docx,.doc,.txt"
            className="hidden"
            onChange={e => setFile(e.target.files[0])}
          />
          {file ? (
            <div className="text-center">
              <p className="text-2xl mb-1">📄</p>
              <p className="text-sm font-medium text-gray-700">{file.name}</p>
              <p className="text-xs text-gray-400 mt-1">{(file.size / 1024).toFixed(1)} KB</p>
            </div>
          ) : (
            <div className="text-center">
              <p className="text-3xl mb-2">📁</p>
              <p className="text-sm text-gray-500">클릭하여 파일 선택</p>
              <p className="text-xs text-gray-400 mt-1">PDF, DOCX, TXT 지원</p>
            </div>
          )}
        </label>
      )}

      {tab === 'handwriting' && (
        <label
          htmlFor="image-input"
          className="flex flex-col items-center justify-center w-full min-h-44 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-400 transition-colors bg-white overflow-hidden"
        >
          <input
            id="image-input"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={e => {
              const f = e.target.files[0];
              setImage(f);
              setImagePreview(URL.createObjectURL(f));
            }}
          />
          {imagePreview ? (
            <img src={imagePreview} alt="미리보기" className="max-h-64 object-contain p-2" />
          ) : (
            <div className="text-center p-8">
              <p className="text-3xl mb-2">✍️</p>
              <p className="text-sm text-gray-500">손글씨 사진 선택</p>
              <p className="text-xs text-gray-400 mt-1">JPG, PNG, HEIC 등</p>
            </div>
          )}
        </label>
      )}

      {error && (
        <p className="mt-3 text-sm text-red-600 bg-red-50 px-3 py-2 rounded border border-red-200">
          {error}
        </p>
      )}

      <button
        onClick={handleSubmit}
        disabled={!canSubmit || loading}
        className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            번역 중...
          </span>
        ) : (
          '번역하기'
        )}
      </button>

      {loading && (
        <p className="mt-3 text-xs text-center text-gray-400">
          Claude가 FR → EN → KO 순서로 번역 중입니다. 잠시 기다려 주세요.
        </p>
      )}
    </div>
  );
}
