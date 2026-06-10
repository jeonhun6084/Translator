'use client';
import { useState } from 'react';

function Panel({ label, flagEmoji, content, lang }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const plain = (content || '').replace(/<[^>]+>/g, '');
    navigator.clipboard.writeText(plain);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 flex flex-col min-h-48">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span>{flagEmoji}</span>
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{label}</span>
        </div>
        <button
          onClick={handleCopy}
          className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
        >
          {copied ? '✓ 복사됨' : '복사'}
        </button>
      </div>
      <div
        className="flex-1 text-sm leading-relaxed text-gray-800"
        lang={lang}
        dangerouslySetInnerHTML={{ __html: content || '' }}
      />
    </div>
  );
}

export default function TranslationViewer({ originalFr, translatedEn, translatedKo }) {
  return (
    <div className="flex-1 p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
      <Panel label="프랑스어" flagEmoji="🇫🇷" content={originalFr} lang="fr" />
      <Panel label="영어" flagEmoji="🇬🇧" content={translatedEn} lang="en" />
      <Panel label="한국어" flagEmoji="🇰🇷" content={translatedKo} lang="ko" />
    </div>
  );
}
