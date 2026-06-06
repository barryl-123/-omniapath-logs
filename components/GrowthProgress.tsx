"use client";

import { useState, useEffect } from "react";
import { Flame, Check, Lock, Star, Target } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { computeMilestones, MILESTONE_LABELS, loggedDays } from "@/lib/journey";
import { CountUp } from "./CountUp";
import type {
  Project,
  LogEntry,
  InterviewLog,
  IterationEvent,
  FeedbackItem,
  EvidenceCard,
  PortfolioSection,
} from "@/data/types";

const CAMP_DAYS = 9;

// Layer D(Phase 2 spec 前拉到前端):路径关卡 + 连续记录 + 证据完整度 + 闭环任务。
// 单人、无后端、不评分、挂真实行为。前端版不持久化(刷新清空)。
export function GrowthProgress({
  project,
  entries,
  interviews,
  iterations,
  feedbacks,
  evidence,
  sections,
  justUnlocked = [],
  onSeen,
}: {
  project: Project;
  entries: LogEntry[];
  interviews: InterviewLog[];
  iterations: IterationEvent[];
  feedbacks: FeedbackItem[];
  evidence: EvidenceCard[];
  sections: PortfolioSection[];
  justUnlocked?: string[];
  onSeen?: () => void;
}) {
  const { t, lang } = useLang();

  const milestones = computeMilestones({
    project,
    entries,
    interviews,
    iterations,
    feedbacks,
  });
  const doneCount = milestones.filter((m) => m.done).length;
  const pathPct = Math.round((doneCount / milestones.length) * 100);
  const nextIdx = milestones.findIndex((m) => !m.done);

  const { set: dayset, logged, longest } = loggedDays(entries, CAMP_DAYS);

  const covered = sections.filter(
    (s) =>
      evidence.some((e) => e.sectionTitle === s.title) ||
      (s.title === "User Discovery" && interviews.length > 0) ||
      (s.title === "Build & Iteration" && iterations.length > 0) ||
      (s.title === "Feedback" && feedbacks.length > 0),
  ).length;
  const evPct = sections.length
    ? Math.round((covered / sections.length) * 100)
    : 0;

  const quests = [
    ...iterations
      .filter((it) => it.nextQuestion && it.nextQuestion.trim())
      .map((it) => ({ id: `it-${it.id}`, text: it.nextQuestion })),
    { id: "q-interview", text: t("pg_q_interview") },
    { id: "q-loop", text: t("pg_q_loop") },
  ];
  const [doneQuests, setDoneQuests] = useState<Set<string>>(new Set());
  const toggleQuest = (id: string) =>
    setDoneQuests((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  const questDoneCount = quests.filter((q) => doneQuests.has(q.id)).length;

  // 进度条从 0 填充(挂载后置真值,CSS transition 自动 tween)
  const [grow, setGrow] = useState(false);
  useEffect(() => {
    const tm = setTimeout(() => setGrow(true), 80);
    return () => clearTimeout(tm);
  }, []);

  // 「刚解锁」爆发展示一次后清除
  useEffect(() => {
    if (justUnlocked.length && onSeen) {
      const tm = setTimeout(onSeen, 2600);
      return () => clearTimeout(tm);
    }
  }, [justUnlocked, onSeen]);

  const fill = (k: string, x: number, n: number) =>
    t(k).replace("{x}", String(x)).replace("{n}", String(n));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-brand-ink">{t("tab_progress")}</h2>
        <p className="mt-1 text-sm leading-relaxed text-brand-gray">
          {t("pg_intro")}
        </p>
      </div>

      {/* 连续记录 streak */}
      <section className="rounded-lg border border-brand-line p-5">
        <div className="flex items-center gap-2">
          <Flame size={18} strokeWidth={2} className="text-brand-blue" />
          <h3 className="text-sm font-medium text-brand-ink">
            {t("pg_streak")}
          </h3>
          <span className="ml-auto text-xs text-brand-gray">
            {fill("pg_days_logged", logged, CAMP_DAYS)}
          </span>
        </div>
        <div className="mt-3 flex items-end gap-2">
          <CountUp
            value={longest}
            className="text-3xl font-bold tabular-nums text-brand-blue"
          />
          <span className="pb-1 text-sm text-brand-gray">
            {t("pg_streak_unit")}
          </span>
        </div>
        <div className="mt-3 flex gap-1.5">
          {Array.from({ length: CAMP_DAYS }, (_, i) => i + 1).map((d) => (
            <div
              key={d}
              title={`Day ${d}`}
              className={`h-9 flex-1 rounded ${
                dayset.has(d) ? "bg-brand-blue" : "bg-brand-line"
              }`}
            />
          ))}
        </div>
        <p className="mt-2 text-xs text-brand-gray">Day 1 – {CAMP_DAYS}</p>
      </section>

      {/* Founder 路径 */}
      <section className="rounded-lg border border-brand-line p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-sm font-medium text-brand-ink">{t("pg_path")}</h3>
          <span className="text-xs text-brand-gray">
            {fill("pg_path_done", doneCount, milestones.length)}
          </span>
        </div>
        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-brand-line">
          <div
            className="h-full rounded-full bg-brand-blue transition-all duration-700 ease-out"
            style={{ width: grow ? `${pathPct}%` : "0%" }}
          />
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {milestones.map((m, i) => {
            const label = MILESTONE_LABELS[m.key]?.[lang] ?? m.key;
            const isGoal = m.key === "paying";
            const isNext = i === nextIdx;
            const celebrating = justUnlocked.includes(m.key);
            return (
              <div
                key={m.key}
                style={{ animationDelay: `${i * 40}ms` }}
                className={`motion-pop flex items-center gap-2.5 rounded-md border p-2.5 ${
                  m.done
                    ? "border-brand-blue/30 bg-brand-tint/40"
                    : "border-brand-line bg-white"
                } ${isNext ? "motion-pulse" : ""} ${celebrating ? "ring-2 ring-brand-blue" : ""}`}
              >
                <span
                  className={`relative flex h-6 w-6 flex-none items-center justify-center rounded-full ${
                    m.done
                      ? "bg-brand-blue text-white"
                      : isGoal
                        ? "border border-brand-blue bg-white text-brand-blue"
                        : "bg-brand-line text-brand-gray"
                  }`}
                >
                  {celebrating && (
                    <>
                      <span className="op-burst absolute inset-0 rounded-full border-2 border-brand-blue" />
                      <span
                        className="op-burst absolute inset-0 rounded-full border-2 border-brand-blue-light"
                        style={{ animationDelay: "0.18s" }}
                      />
                    </>
                  )}
                  {m.done ? (
                    <Check size={13} strokeWidth={2.5} />
                  ) : isGoal ? (
                    <Star size={12} strokeWidth={2} />
                  ) : (
                    <Lock size={11} strokeWidth={2} />
                  )}
                </span>
                <span
                  className={`text-[13px] leading-tight ${
                    m.done ? "font-medium text-brand-ink" : "text-brand-gray"
                  }`}
                >
                  {label}
                </span>
                {celebrating ? (
                  <span className="ml-auto flex-none rounded-[4px] bg-brand-blue px-1.5 py-0.5 text-[10px] font-medium text-white">
                    {t("pg_unlocked")}
                  </span>
                ) : isGoal ? (
                  <span className="ml-auto flex-none rounded-[4px] bg-brand-blue px-1.5 py-0.5 text-[10px] font-medium text-white">
                    {t("pg_goal")}
                  </span>
                ) : isNext ? (
                  <span className="ml-auto flex-none text-[10px] font-medium text-brand-blue">
                    {t("pg_next")}
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      {/* 证据完整度 */}
      <section className="rounded-lg border border-brand-line p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-sm font-medium text-brand-ink">
            {t("pg_evidence")}
          </h3>
          <span className="text-xs text-brand-gray">
            {fill("pg_evidence_done", covered, sections.length)}
          </span>
        </div>
        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-brand-line">
          <div
            className="h-full rounded-full bg-brand-blue transition-all duration-700 ease-out"
            style={{ width: grow ? `${evPct}%` : "0%" }}
          />
        </div>
        <p className="mt-2 text-xs text-brand-gray">{t("pg_evidence_note")}</p>
      </section>

      {/* 闭环任务 */}
      <section className="rounded-lg border border-brand-line p-5">
        <div className="flex items-center gap-2">
          <Target size={18} strokeWidth={2} className="text-brand-blue" />
          <h3 className="text-sm font-medium text-brand-ink">
            {t("pg_quests")}
          </h3>
          <span className="ml-auto text-xs text-brand-gray">
            {fill("pg_quests_progress", questDoneCount, quests.length)}
          </span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-brand-gray">
          {t("pg_quests_note")}
        </p>
        <ul className="mt-3 space-y-2">
          {quests.map((q) => {
            const isDone = doneQuests.has(q.id);
            return (
              <li
                key={q.id}
                className={`flex items-start gap-3 rounded-md border border-brand-line p-3 ${
                  isDone ? "bg-[#fafbff]" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleQuest(q.id)}
                  aria-label="toggle quest"
                  className={`mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full border transition-colors ${
                    isDone
                      ? "border-brand-blue bg-brand-blue text-white"
                      : "border-brand-line text-transparent hover:border-brand-blue"
                  }`}
                >
                  <Check size={12} strokeWidth={3} />
                </button>
                <span
                  className={`text-[14px] leading-relaxed ${
                    isDone ? "text-brand-gray line-through" : "text-brand-ink"
                  }`}
                >
                  {q.text}
                </span>
                <button
                  type="button"
                  onClick={() => toggleQuest(q.id)}
                  className="tap ml-auto flex-none whitespace-nowrap text-xs font-medium text-brand-gray transition-colors hover:text-brand-blue"
                >
                  {isDone ? t("pg_quest_done") : t("pg_mark_done")}
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
