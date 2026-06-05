"use client";

import { GenerateBar } from "./GenerateBar";
import { useLang } from "@/lib/i18n";
import type { Capability } from "@/data/types";

// 成长报告(output):由 AI 从录入生成,证据导向、不打分。
export function GrowthReport({
  capabilities,
  onRegenerate,
}: {
  capabilities: Capability[];
  onRegenerate: () => void;
}) {
  const { t } = useLang();
  return (
    <div>
      <GenerateBar onRegenerate={onRegenerate} />

      <p className="border border-brand-line bg-[#fafafa] px-4 py-3 text-sm leading-relaxed text-brand-gray">
        {t("report_note")}
      </p>

      <div className="mt-2 border-t border-brand-line">
        {capabilities.map((c) => (
          <div key={c.dimension} className="border-b border-brand-line py-4">
            <div className="flex items-center gap-2.5">
              <h3 className="text-[15px] font-semibold text-brand-ink">
                {c.dimension}
              </h3>
              {c.status === "shown" ? (
                <span className="rounded-[4px] bg-brand-blue px-2 py-0.5 text-xs font-medium text-white">
                  {t("status_shown")}
                </span>
              ) : (
                <span className="rounded-[4px] bg-[#f2f2f2] px-2 py-0.5 text-xs font-medium text-brand-gray">
                  {t("status_developing")}
                </span>
              )}
            </div>
            <p className="mt-2 text-[15px] leading-relaxed text-brand-ink">
              {c.evidence}
            </p>
            <p className="mt-1.5 text-[13px] text-brand-gray">
              {t("source")} · {c.source}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
