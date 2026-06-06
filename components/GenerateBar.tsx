"use client";

import { Sparkles } from "lucide-react";
import { useLang } from "@/lib/i18n";

// 产出页顶部:说明「这是 AI 从录入生成的」+ 由 AI 生成 / 重新生成
export function GenerateBar({ onRegenerate }: { onRegenerate: () => void }) {
  const { t } = useLang();
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-brand-line bg-brand-tint px-3 py-2">
      <span className="text-[13px] text-brand-blue">{t("ai_output_note")}</span>
      <button
        type="button"
        onClick={onRegenerate}
        className="tap inline-flex flex-none items-center gap-1.5 rounded-md bg-brand-blue px-3 py-1.5 text-[13px] font-medium text-white transition-colors hover:bg-brand-blue-light"
      >
        <Sparkles size={14} strokeWidth={1.75} />
        {t("ai_generate")}
      </button>
    </div>
  );
}
