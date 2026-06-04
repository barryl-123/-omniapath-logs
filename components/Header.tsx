import Image from "next/image";
import { student, project } from "@/data/seed";

// 真实 OMNIAPATH logo + 当前学生信息行(本版无登录,故无登出)
export function Header() {
  return (
    <header className="border-b border-brand-line">
      <div className="mx-auto max-w-3xl px-5 py-5 sm:px-8">
        <div className="flex items-center gap-2.5">
          <Image
            src="/omniapath-logo.png"
            alt="OMNIAPATH"
            width={860}
            height={168}
            priority
            className="h-8 w-auto"
          />
          <span className="text-sm text-brand-gray">Logs · 成长记录</span>
        </div>
        <p className="mt-2.5 text-sm text-brand-gray">
          {student.name} · {student.age} 岁 · {student.program} · 项目「
          {project.name}」
        </p>
      </div>
    </header>
  );
}
