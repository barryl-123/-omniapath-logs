"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, Link as LinkIcon, Check, Globe } from "lucide-react";
import { student, project } from "@/data/seed";
import { MetricChip } from "./MetricChip";
import { JourneyProgress } from "./JourneyProgress";
import { useLang } from "@/lib/i18n";
import type {
  LogEntry,
  PortfolioSection,
  InterviewLog,
  IterationEvent,
  FeedbackItem,
} from "@/data/types";

// Build in Public:干净的单列、只读、可分享的公开页 —— 让更多人看到 Yeyang 在 build 什么。
export function PublicView({
  entries,
  sections,
  interviews,
  iterations,
  feedbacks,
  onExit,
}: {
  entries: LogEntry[];
  sections: PortfolioSection[];
  interviews: InterviewLog[];
  iterations: IterationEvent[];
  feedbacks: FeedbackItem[];
  onExit: () => void;
}) {
  const { t, lang } = useLang();
  const [copied, setCopied] = useState(false);
  const publicUrl = `omniapath.com/logs/${student.name.toLowerCase()}`;

  function copy() {
    try {
      navigator.clipboard?.writeText(`https://${publicUrl}`);
    } catch {
      // ignore
    }
    setCopied(true);
  }

  return (
    <div className="flex min-h-screen flex-col">
      <div className="h-1 bg-brand-blue" aria-hidden />

      <header className="border-b border-brand-line">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-2.5">
            <Image
              src="/omniapath-logo.png"
              alt="OMNIAPATH"
              width={860}
              height={168}
              priority
              className="h-6 w-auto"
            />
            <span className="inline-flex items-center gap-1 text-xs text-brand-gray">
              <Globe size={12} strokeWidth={1.75} />
              {t("public_badge")}
            </span>
          </div>
          <button
            type="button"
            onClick={onExit}
            className="inline-flex flex-none items-center gap-1.5 border border-brand-line px-3 py-1.5 text-[13px] text-brand-gray transition-colors hover:border-brand-blue-light hover:text-brand-ink"
          >
            <ArrowLeft size={14} strokeWidth={1.75} />
            {t("back_workspace")}
          </button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-2xl flex-1 px-5 py-10 sm:px-8">
        {/* hero */}
        <p className="text-sm text-brand-gray">
          {student.name} {t("building_public")}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-brand-ink">
          {project.name}
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-brand-gray">
          {project.tagline}
        </p>

        {/* share */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border border-brand-line bg-brand-tint px-3 py-2">
          <LinkIcon size={14} strokeWidth={1.75} className="text-brand-blue" />
          <span className="text-[13px] text-brand-blue">{publicUrl}</span>
          <button
            type="button"
            onClick={copy}
            className="ml-auto inline-flex items-center gap-1 text-[13px] font-medium text-brand-blue transition-colors hover:text-brand-blue-light"
          >
            {copied ? (
              <>
                <Check size={13} strokeWidth={2} />
                {t("copied")}
              </>
            ) : (
              t("copy")
            )}
          </button>
        </div>

        {/* founder journey progress(家长 / 外人一眼看到进展)*/}
        <div className="mt-8">
          <JourneyProgress
            project={project}
            entries={entries}
            interviews={interviews}
            iterations={iterations}
            feedbacks={feedbacks}
          />
        </div>

        {/* outcomes */}
        {project.outcomes.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {project.outcomes.map((o) => (
              <MetricChip key={o} label={o} />
            ))}
          </div>
        )}

        {/* updates */}
        <h2 className="mt-10 text-sm font-medium text-brand-gray">
          {t("public_updates")}
        </h2>
        <ol className="mt-3 space-y-5">
          {entries.map((e) => (
            <li key={e.id}>
              <div className="flex items-center gap-2.5">
                <span className="text-sm font-semibold text-brand-ink">
                  {e.day}
                </span>
                <span className="rounded-[4px] bg-[#f2f2f2] px-2 py-0.5 text-xs text-brand-gray">
                  {t(`type_${e.type}`)}
                </span>
              </div>
              <p className="mt-1.5 text-[15px] leading-relaxed text-brand-ink">
                {e.text}
              </p>
              {e.metrics && e.metrics.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {e.metrics.map((m) => (
                    <MetricChip key={m} label={m} />
                  ))}
                </div>
              )}
            </li>
          ))}
        </ol>

        {/* what I'm building */}
        <h2 className="mt-10 text-sm font-medium text-brand-gray">
          {t("about_build")}
        </h2>
        <div className="mt-3 border-t border-brand-line">
          {sections.map((s, i) => (
            <section key={s.title} className="border-b border-brand-line py-4">
              <div className="flex items-baseline gap-2.5">
                <span className="text-xs font-medium tabular-nums text-brand-gray">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[15px] font-semibold text-brand-ink">
                  {s.title}
                </h3>
                {lang === "zh" && (
                  <span className="text-xs text-brand-gray">{s.subtitle}</span>
                )}
              </div>
              <p className="mt-1.5 text-[15px] leading-relaxed text-brand-ink">
                {s.body}
              </p>
            </section>
          ))}
        </div>
      </main>

      <footer className="mt-auto border-t border-brand-line">
        <div className="mx-auto flex max-w-2xl items-center gap-2.5 px-5 py-6 sm:px-8">
          <Image
            src="/omniapath-logo.png"
            alt="OMNIAPATH"
            width={860}
            height={168}
            className="h-5 w-auto"
          />
          <span className="text-sm font-medium text-brand-ink">
            From First Idea to First Customer
          </span>
        </div>
      </footer>
    </div>
  );
}
