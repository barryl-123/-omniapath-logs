"use client";

import { useState, useEffect } from "react";
import { Flame, ArrowRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { computeMilestones, loggedDays } from "@/lib/journey";
import type {
  Project,
  LogEntry,
  InterviewLog,
  IterationEvent,
  FeedbackItem,
} from "@/data/types";

// 时间线顶部的「会生长的路径」进度卡 —— 对齐移动版 /path 的视觉。
export function PathProgress({
  project,
  entries,
  interviews,
  iterations,
  feedbacks,
  onOpen,
}: {
  project: Project;
  entries: LogEntry[];
  interviews: InterviewLog[];
  iterations: IterationEvent[];
  feedbacks: FeedbackItem[];
  onOpen: () => void;
}) {
  const { t } = useLang();
  const ms = computeMilestones({
    project,
    entries,
    interviews,
    iterations,
    feedbacks,
  });
  const done = ms.filter((m) => m.done).length;
  const total = ms.length;
  const pct = Math.round((done / total) * 100);
  const { longest } = loggedDays(entries, 9);

  const [grow, setGrow] = useState(false);
  useEffect(() => {
    const x = setTimeout(() => setGrow(true), 80);
    return () => clearTimeout(x);
  }, []);

  return (
    <div className="rounded-lg border border-brand-line p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-brand-gray">
          {t("pp_toward")}
        </span>
        <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-brand-blue">
          <Flame size={14} strokeWidth={2} />
          {t("pp_streak").replace("{x}", String(longest))}
        </span>
      </div>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#f4f4f4]">
        <div
          className="h-full rounded-full bg-brand-blue transition-all duration-700 ease-out"
          style={{ width: grow ? `${pct}%` : "0%" }}
        />
      </div>
      <div className="mt-2.5 flex items-center justify-between">
        <span className="text-xs text-brand-gray">
          {t("pp_nodes").replace("{x}", String(done)).replace("{n}", String(total))}
        </span>
        <button
          type="button"
          onClick={onOpen}
          className="tap inline-flex items-center gap-1 text-xs font-medium text-brand-blue transition-colors hover:text-brand-blue-light"
        >
          {t("nd_open")}
          <ArrowRight size={13} strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
