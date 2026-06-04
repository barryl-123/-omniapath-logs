"use client";

import Image from "next/image";
import { Languages } from "lucide-react";
import { student, project } from "@/data/seed";
import { useLang } from "@/lib/i18n";

// 真实 OMNIAPATH logo + 当前学生信息行 + 中英切换(一个 button)
export function Header() {
  const { lang, toggle, t } = useLang();

  return (
    <header className="border-b border-brand-line">
      <div className="mx-auto flex max-w-3xl items-start justify-between gap-4 px-5 py-5 sm:px-8">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <Image
              src="/omniapath-logo.png"
              alt="OMNIAPATH"
              width={860}
              height={168}
              priority
              className="h-8 w-auto"
            />
            <span className="text-sm text-brand-gray">{t("brand_sub")}</span>
          </div>
          <p className="mt-2.5 text-sm text-brand-gray">
            {lang === "zh"
              ? `${student.name} · ${student.age} 岁 · ${student.program} · 项目「${project.name}」`
              : `${student.name} · ${student.age} · ${student.program} · Project "${project.name}"`}
          </p>
        </div>

        <button
          type="button"
          onClick={toggle}
          aria-label="Switch language"
          className="inline-flex flex-none items-center gap-1.5 border border-brand-line px-3 py-1.5 text-[13px] text-brand-gray transition-colors hover:border-brand-blue-light hover:text-brand-ink"
        >
          <Languages size={15} strokeWidth={1.75} />
          {lang === "zh" ? "EN" : "中文"}
        </button>
      </div>
    </header>
  );
}
