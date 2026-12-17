"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TodoDetailContent } from "./todos/[id]/page";
import { EditTodoContent } from "./todos/[id]/edit/page";

// GitHub Pages는 미리 생성되지 않은 주소(/todos/<실제 id>)에 이 404 페이지를
// 내려준다. 주소에서 id를 읽어 상세/수정 화면을 그대로 렌더링한다.
export default function NotFound() {
  const pathname = usePathname() ?? "";
  const match = pathname.match(/\/todos\/([^/]+)(\/edit)?\/?$/);
  if (match && match[1] !== "new" && match[1] !== "_") {
    const id = decodeURIComponent(match[1]);
    return match[2] ? <EditTodoContent id={id} /> : <TodoDetailContent id={id} />;
  }
  return (
    <div className="text-center py-10">
      <p className="text-gray-500 mb-4">페이지를 찾을 수 없습니다.</p>
      <Link href="/" className="text-blue-500 underline">목록으로 돌아가기</Link>
    </div>
  );
}
