import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(request, { params }) {
  const { id } = await params;
  const doc = db.prepare('SELECT * FROM documents WHERE id = ?').get(id);
  if (!doc) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ ...doc, tags: JSON.parse(doc.tags || '[]') });
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  db.prepare('DELETE FROM documents WHERE id = ?').run(id);
  return NextResponse.json({ success: true });
}
