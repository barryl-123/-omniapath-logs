"use client";

import { useLang } from "@/lib/i18n";
import { computeMilestones } from "@/lib/journey";
import type {
  Project,
  LogEntry,
  InterviewLog,
  IterationEvent,
  FeedbackItem,
} from "@/data/types";

// Founder Journey 进度条:完成度 % + 关键计数(从录入数据算出)
export function JourneyProgress({
  project,
  entries,
  interviews,
  iterations,
  feedbacks,
}: {
  project: Project;
  entries: LogEntry[];
  interviews: InterviewLog[];
  iterations: IterationEvent[];
  feedbacks: FeedbackItem[];
}) {
  const { t } = useLang();
  const milestones = computeMilestones({
    project,
    entries,
    interviews,
    iterations,
    feedbacks,
  });
  const done = milestones.filter((m) => m.done).length;
  const total = milestones.length;
  const pct = Math.round((done / total) * 100);

  return (
    <div className="border border-brand-line p-4 sm:p-5">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-medium text-brand-ink">
          {t("journey_title")}
        </span>
        <span className="text-lg font-bold tabular-nums text-brand-blue">
          {pct}%
        </span>
      </div>

      <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-brand-line">
        <div
          className="h-full rounded-full bg-brand-blue transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>

      <p className="mt-2 text-xs text-brand-gray">
        {t("journey_done")
          .replace("{x}", String(done))
          .replace("{n}", String(total))}
      </p>

      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-brand-gray">
        <span>
          <span className="font-medium text-brand-ink">{interviews.length}</span>{" "}
          {t("cnt_interviews")}
        </span>
        <span>
          <span className="font-medium text-brand-ink">{iterations.length}</span>{" "}
          {t("cnt_iterations")}
        </span>
        <span>
          <span className="font-medium text-brand-ink">{feedbacks.length}</span>{" "}
          {t("cnt_feedback")}
        </span>
        <span>
          <span className="font-medium text-brand-ink">{entries.length}</span>{" "}
          {t("cnt_entries")}
        </span>
      </div>
    </div>
  );
}
