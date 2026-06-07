"use client";

import { useState } from "react";
import { Trophy } from "lucide-react";
import { LangProvider, useLang } from "@/lib/i18n";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { TabNav } from "./TabNav";
import { Composer } from "./Composer";
import { Timeline } from "./Timeline";
import { CaptureView } from "./CaptureView";
import { Portfolio } from "./Portfolio";
import { GrowthReport } from "./GrowthReport";
import { ParentDigest } from "./ParentDigest";
import { PublicView } from "./PublicView";
import { GrowthProgress } from "./GrowthProgress";
import { PathProgress } from "./PathProgress";
import { SiteNav } from "./SiteNav";
import { type TabKey } from "./tabs";
import {
  student,
  project,
  seedInterviews,
  seedIterations,
  seedFeedbacks,
  portfolioSections,
  capabilities as seedCapabilities,
  digest as seedDigest,
} from "@/data/seed";
import {
  generatePortfolio,
  generateReport,
  generateDigest,
} from "@/lib/insights";
import { computeMilestones, MILESTONE_LABELS } from "@/lib/journey";
import { useStore, store } from "@/lib/store";
import type {
  LogEntry,
  InterviewLog,
  IterationEvent,
  FeedbackItem,
  PortfolioSection,
  Capability,
  DigestContent,
} from "@/data/types";

// 无登录纯前端:录入(时间线/过程记录)→ AI 产出(作品集/报告/周报)。
export function App() {
  const [mode, setMode] = useState<"private" | "public">("private");
  const [tab, setTab] = useState<TabKey>("timeline");
  const [celebrate, setCelebrate] = useState(false);
  const [celebrateKey, setCelebrateKey] = useState<string | null>(null);
  const [justUnlocked, setJustUnlocked] = useState<string[]>([]);

  // 跨路由共享(时间线 entry + 作品集 evidence + cohort 动态 post)
  const { entries, evidence } = useStore();

  // 录入 input(/app 本地)
  const [interviews, setInterviews] = useState<InterviewLog[]>(seedInterviews);
  const [iterations, setIterations] =
    useState<IterationEvent[]>(seedIterations);
  const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>(seedFeedbacks);

  // 产出 output(由 AI 从录入生成,可手动微调)
  const [sections, setSections] =
    useState<PortfolioSection[]>(portfolioSections);
  const [capabilities, setCapabilities] =
    useState<Capability[]>(seedCapabilities);
  const [digest, setDigest] = useState<DigestContent>(seedDigest);

  function addEntry(entry: LogEntry) {
    const next = [entry, ...entries];
    // 记一条 → 比对里程碑前后,找出「刚解锁」的关卡(联动成长进度)
    const before = computeMilestones({
      project,
      entries,
      interviews,
      iterations,
      feedbacks,
    });
    const after = computeMilestones({
      project,
      entries: next,
      interviews,
      iterations,
      feedbacks,
    });
    const newly = after
      .filter((m, i) => m.done && !before[i].done)
      .map((m) => m.key);

    store.addEntry(entry);
    setTab("timeline");

    if (newly.length > 0 || entry.type === "milestone") {
      setJustUnlocked(newly);
      setCelebrateKey(newly[0] ?? null);
      setCelebrate(true);
      window.setTimeout(() => setCelebrate(false), 2400);
    }
  }
  function updateEntry(updated: LogEntry) {
    store.updateEntry(updated);
  }
  function deleteEntry(id: string) {
    store.deleteEntry(id);
  }
  function updateSection(index: number, body: string) {
    setSections((prev) =>
      prev.map((s, i) => (i === index ? { ...s, body } : s)),
    );
  }

  // 当前所有录入 → 喂给生成器(Phase 2 换成 LLM)
  const genInput = () => ({
    student,
    project,
    entries,
    interviews,
    iterations,
    feedbacks,
  });

  return (
    <LangProvider>
      {mode === "public" ? (
        <PublicView
          entries={entries}
          sections={sections}
          interviews={interviews}
          iterations={iterations}
          feedbacks={feedbacks}
          onExit={() => setMode("private")}
        />
      ) : (
        <div className="flex min-h-screen flex-col">
          <CelebrationToast show={celebrate} mkey={celebrateKey} />
          <SiteNav />
          <Header onBuildInPublic={() => setMode("public")} />
          <TabNav active={tab} onChange={setTab} />

          <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-8 sm:px-8">
            {tab === "timeline" && (
              <div className="space-y-6">
                <PathProgress
                  project={project}
                  entries={entries}
                  interviews={interviews}
                  iterations={iterations}
                  feedbacks={feedbacks}
                  onOpen={() => setTab("progress")}
                />
                <Composer
                  onAdd={addEntry}
                  sections={sections}
                  onAddEvidence={store.addEvidence}
                  onPublishFeed={store.addFeedPost}
                />
                <Timeline
                  entries={entries}
                  onUpdate={updateEntry}
                  onDelete={deleteEntry}
                />
              </div>
            )}
            {tab === "progress" && (
              <GrowthProgress
                project={project}
                entries={entries}
                interviews={interviews}
                iterations={iterations}
                feedbacks={feedbacks}
                evidence={evidence}
                sections={sections}
                justUnlocked={justUnlocked}
                onSeen={() => setJustUnlocked([])}
              />
            )}
            {tab === "capture" && (
              <CaptureView
                interviews={interviews}
                iterations={iterations}
                feedbacks={feedbacks}
                onAddInterview={(i) => setInterviews((p) => [i, ...p])}
                onAddIteration={(i) => setIterations((p) => [i, ...p])}
                onAddFeedback={(f) => setFeedbacks((p) => [f, ...p])}
              />
            )}
            {tab === "portfolio" && (
              <Portfolio
                sections={sections}
                onUpdateSection={updateSection}
                onRegenerate={() => setSections(generatePortfolio(genInput()))}
                interviews={interviews}
                iterations={iterations}
                feedbacks={feedbacks}
                evidence={evidence}
                onAddEvidence={store.addEvidence}
                onUpdateEvidence={store.updateEvidence}
                onDeleteEvidence={store.deleteEvidence}
              />
            )}
            {tab === "report" && (
              <GrowthReport
                capabilities={capabilities}
                onRegenerate={() => setCapabilities(generateReport(genInput()))}
              />
            )}
            {tab === "digest" && (
              <ParentDigest
                digest={digest}
                onRegenerate={() => setDigest(generateDigest(genInput()))}
              />
            )}
          </main>

          <Footer />
        </div>
      )}
    </LangProvider>
  );
}

function CelebrationToast({
  show,
  mkey,
}: {
  show: boolean;
  mkey: string | null;
}) {
  const { t, lang } = useLang();
  if (!show) return null;
  const name = mkey ? MILESTONE_LABELS[mkey]?.[lang] : null;
  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-20 z-50 flex justify-center px-4"
      style={{ animation: "op-toast .4s ease both" }}
    >
      <div className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-4 py-2 text-sm font-semibold text-white shadow-lg">
        <Trophy size={15} strokeWidth={2} />
        {t("cel_milestone")}
        {name ? ` · ${name}` : ""}
      </div>
    </div>
  );
}
