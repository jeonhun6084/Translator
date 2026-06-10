'use client';
import { useRouter } from 'next/navigation';

export default function DeleteButton({ docId }) {
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm('이 문서를 삭제하시겠습니까?')) return;
    await fetch(`/api/documents/${docId}`, { method: 'DELETE' });
    router.push('/');
  };

  return (
    <button
      onClick={handleDelete}
      className="text-xs text-red-400 hover:text-red-600 flex-shrink-0 transition-colors"
    >
      삭제
    </button>
  );
}
