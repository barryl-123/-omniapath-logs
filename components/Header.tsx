import { student, project } from "@/data/seed";

// 字标 + 当前学生信息行
export function Header() {
  return (
    <header className="border-b border-brand-line">
      <div className="mx-auto max-w-3xl px-5 py-5 sm:px-8">
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-bold tracking-tight text-brand-blue">
            OMNIAPATH
          </span>
          <span className="text-sm text-brand-gray">Logs · 成长记录</span>
        </div>
        <p className="mt-1.5 text-sm text-brand-gray">
          {student.name} · {student.age} 岁 · {student.program} · 项目「
          {project.name}」
        </p>
      </div>
    </header>
  );
}
