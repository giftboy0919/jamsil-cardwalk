export const metadata = {
  title: '잠실 카드워크',
  description: '잠실 거리를 걸으며 한 주를 보내면, 에이전트가 내 소비에 맞는 롯데카드를 추천하는 게임',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0f1222',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body style={{ margin: 0, background: '#0f1222', overflow: 'hidden' }}>{children}</body>
    </html>
  );
}
