"use client";

import type { LogEntry } from "@/data/types";
import { MetricChip } from "./MetricChip";
import { useLang } from "@/lib/i18n";

// 一条记录:左侧时间线轨道(圆点 + 连接竖线) + 右侧内容
// 仅里程碑的圆点用深蓝,其余用灰;类型标签整体保持灰色。
export function EntryCard({
  entry,
  isLast,
}: {
  entry: LogEntry;
  isLast: boolean;
}) {
  const { t } = useLang();
  const isMilestone = entry.type === "milestone";

  return (
    <li className="relative flex gap-4 pb-8 last:pb-0">
      {/* 轨道 */}
      <div className="relative flex w-3 flex-none justify-center">
        {!isLast && (
          <span
            className="absolute top-2 bottom-0 left-1/2 w-px -translate-x-1/2 bg-brand-line"
            aria-hidden
          />
        )}
        <span
          className={`relative z-10 mt-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-white ${
            isMilestone ? "bg-brand-blue" : "bg-brand-gray"
          }`}
          aria-hidden
        />
      </div>

      {/* 内容 */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2.5">
          <span className="text-sm font-semibold text-brand-ink">
            {entry.day}
          </span>
          <span className="inline-flex items-center rounded-[4px] bg-[#f2f2f2] px-2 py-0.5 text-xs text-brand-gray">
            {t(`type_${entry.type}`)}
          </span>
        </div>

        <p className="mt-2 text-[15px] leading-relaxed text-brand-ink">
          {entry.text}
        </p>

        {entry.metrics && entry.metrics.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {entry.metrics.map((m) => (
              <MetricChip key={m} label={m} />
            ))}
          </div>
        )}
      </div>
    </li>
  );
}
