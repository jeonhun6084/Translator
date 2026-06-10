import './globals.css';

export const metadata = {
  title: 'Translator',
  description: '프랑스어 → 한국어 번역 관리',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body className="bg-gray-50 min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
