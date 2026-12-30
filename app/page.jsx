'use client';

import { useEffect, useRef } from 'react';

// 게임은 public/game/index.html 하나로 완성되어 있어서, Next 페이지는 그 파일을 화면 가득 띄운다.
export default function Home() {
  const frame = useRef(null);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    // 같은 출처라서 바로 포커스를 줄 수 있다 → 클릭하지 않아도 키보드가 먹는다.
    const focus = () => {
      try {
        el.contentWindow?.focus();
      } catch {}
    };
    el.addEventListener('load', focus);
    return () => el.removeEventListener('load', focus);
  }, []);

  return (
    <iframe
      ref={frame}
      src="/game/index.html"
      title="잠실 카드워크"
      allow="fullscreen"
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100dvh', border: 0, display: 'block' }}
    />
  );
}
