import React from "react";

// GitHub Pages 정적 배포용: 실제 id는 브라우저(localStorage)에만 있으므로
// 빌드 시에는 자리표시자 경로 하나만 생성하고, 실제 상세/수정 화면은
// app/not-found.tsx가 주소의 id를 읽어 렌더링한다.
export function generateStaticParams() {
  return [{ id: "_" }];
}

export default function TodoIdLayout({ children }: { children: React.ReactNode }) {
  return children;
}
