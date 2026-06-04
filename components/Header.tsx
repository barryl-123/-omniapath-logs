import type { Student } from "@/data/types";
import { LogoutButton } from "./LogoutButton";

// 字标 + 当前登录学生信息行 + 登出
export function Header({
  student,
  projectName,
}: {
  student: Student;
  projectName?: string;
}) {
  return (
    <header className="border-b border-brand-line">
      <div className="mx-auto flex max-w-3xl items-start justify-between gap-4 px-5 py-5 sm:px-8">
        <div className="min-w-0">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold tracking-tight text-brand-blue">
              OMNIAPATH
            </span>
            <span className="text-sm text-brand-gray">Logs · 成长记录</span>
          </div>
          <p className="mt-1.5 text-sm text-brand-gray">
            {student.name}
            {student.age ? ` · ${student.age} 岁` : ""}
            {student.program ? ` · ${student.program}` : ""}
            {projectName ? ` · 项目「${projectName}」` : ""}
          </p>
        </div>
        <LogoutButton />
      </div>
    </header>
  );
}
