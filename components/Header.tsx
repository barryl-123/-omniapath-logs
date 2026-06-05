"use client";

import { ArrowUpRight, Globe, Languages } from "lucide-react";
import { student, project } from "@/data/seed";
import { useLang } from "@/lib/i18n";

// 工作台的上下文条(logo / 全站导航在 SiteNav 里)。学生信息 + 项目 button + Build in Public + 中英切换
export function Header({ onBuildInPublic }: { onBuildInPublic: () => void }) {
  const { lang, toggle, t } = useLang();

  return (
    <header className="border-b border-brand-line">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3 sm:px-8">
        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1.5">
          <span className="text-sm text-brand-gray">
            {lang === "zh"
              ? `${student.name} · ${student.age} 岁 · ${student.program}`
              : `${student.name} · ${student.age} · ${student.program}`}
          </span>
          <a
            href="/burbur"
            className="inline-flex items-center gap-1 rounded-[4px] border border-brand-line bg-brand-tint px-2 py-0.5 text-[13px] font-medium text-brand-blue transition-colors hover:border-brand-blue hover:bg-brand-blue hover:text-white"
          >
            {t("project_label")} · {project.name}
            <ArrowUpRight size={13} strokeWidth={2} />
          </a>
        </div>

        <div className="flex flex-none items-center gap-2">
          <button
            type="button"
            onClick={onBuildInPublic}
            className="inline-flex items-center gap-1.5 bg-brand-blue px-3 py-1.5 text-[13px] font-medium text-white transition-colors hover:bg-brand-blue-light"
          >
            <Globe size={14} strokeWidth={1.75} />
            {t("build_public_btn")}
          </button>
          <button
            type="button"
            onClick={toggle}
            aria-label="Switch language"
            className="inline-flex items-center gap-1.5 border border-brand-line px-3 py-1.5 text-[13px] text-brand-gray transition-colors hover:border-brand-blue-light hover:text-brand-ink"
          >
            <Languages size={15} strokeWidth={1.75} />
            {lang === "zh" ? "EN" : "中文"}
          </button>
        </div>
      </div>
    </header>
  );
}
