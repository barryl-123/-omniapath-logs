"use client";

import Image from "next/image";
import { Languages, ArrowUpRight, Globe } from "lucide-react";
import { student, project } from "@/data/seed";
import { useLang } from "@/lib/i18n";

// OMNIAPATH logo + 学生信息 + 项目 button + Build in Public + 中英切换
export function Header({ onBuildInPublic }: { onBuildInPublic: () => void }) {
  const { lang, toggle, t } = useLang();

  return (
    <header className="border-b border-brand-line">
      <div className="mx-auto flex max-w-3xl items-start justify-between gap-4 px-5 py-5 sm:px-8">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <a href="/" aria-label="OMNIAPATH home" className="flex-none">
              <Image
                src="/omniapath-logo.png"
                alt="OMNIAPATH"
                width={860}
                height={168}
                priority
                className="h-8 w-auto"
              />
            </a>
            <span className="text-sm text-brand-gray">{t("brand_sub")}</span>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1.5">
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
        </div>

        <div className="flex flex-none items-center gap-2">
          {/* Build in Public —— 把个人页变成公开页 */}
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
