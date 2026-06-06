"use client";

import { Flame, ArrowRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { computeMilestones, MILESTONE_LABELS, loggedDays } from "@/lib/journey";
import type {
  Project,
  LogEntry,
  InterviewLog,
  IterationEvent,
  FeedbackItem,
} from "@/data/types";

// 时间线顶部的轻量留存提醒:连续记录 + 下一关 → 点开「成长进度」
export function StreakNudge({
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
  const { t, lang } = useLang();
  const { longest } = loggedDays(entries, 9);
  const next = computeMilestones({
    project,
    entries,
    interviews,
    iterations,
    feedbacks,
  }).find((m) => !m.done);
  const nextLabel = next ? MILESTONE_LABELS[next.key]?.[lang] : null;

  return (
    <button
      type="button"
      onClick={onOpen}
      className="tap flex w-full items-center gap-2.5 rounded-lg border border-brand-line bg-brand-tint/40 px-4 py-2.5 text-left transition-colors hover:border-brand-blue/40"
    >
      <Flame size={17} strokeWidth={2} className="flex-none text-brand-blue" />
      <span className="text-sm text-brand-ink">
        <span className="font-semibold">
          {t("nd_streak").replace("{x}", String(longest))}
        </span>
      </span>
      {nextLabel && (
        <span className="hidden text-sm text-brand-gray sm:inline">
          · {t("pg_next")}:
          <span className="font-medium text-brand-ink">{nextLabel}</span>
        </span>
      )}
      <span className="ml-auto inline-flex flex-none items-center gap-1 text-sm font-medium text-brand-blue">
        {t("nd_open")}
        <ArrowRight size={14} strokeWidth={2} />
      </span>
    </button>
  );
}
