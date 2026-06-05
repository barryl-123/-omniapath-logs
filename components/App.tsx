"use client";

import { useState } from "react";
import { LangProvider } from "@/lib/i18n";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { TabNav } from "./TabNav";
import { Composer } from "./Composer";
import { Timeline } from "./Timeline";
import { CaptureView } from "./CaptureView";
import { Portfolio } from "./Portfolio";
import { GrowthReport } from "./GrowthReport";
import { ParentDigest } from "./ParentDigest";
import { type TabKey } from "./tabs";
import {
  seedEntries,
  seedInterviews,
  seedIterations,
  seedFeedbacks,
} from "@/data/seed";
import type {
  LogEntry,
  InterviewLog,
  IterationEvent,
  FeedbackItem,
  EvidenceCard,
} from "@/data/types";

// 无登录纯前端:数据来自本地 seed + React state
export function App() {
  const [tab, setTab] = useState<TabKey>("timeline");
  const [entries, setEntries] = useState<LogEntry[]>(seedEntries);
  const [interviews, setInterviews] = useState<InterviewLog[]>(seedInterviews);
  const [iterations, setIterations] =
    useState<IterationEvent[]>(seedIterations);
  const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>(seedFeedbacks);
  const [evidence, setEvidence] = useState<EvidenceCard[]>([]);

  function addEntry(entry: LogEntry) {
    setEntries((prev) => [entry, ...prev]);
    setTab("timeline");
  }
  function updateEntry(updated: LogEntry) {
    setEntries((prev) => prev.map((e) => (e.id === updated.id ? updated : e)));
  }
  function deleteEntry(id: string) {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  }

  return (
    <LangProvider>
      <div className="flex min-h-screen flex-col">
        {/* OMNIAPATH 品牌强调条 */}
        <div className="h-1 bg-brand-blue" aria-hidden />

        <Header />
        <TabNav active={tab} onChange={setTab} />

        <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-8 sm:px-8">
          {tab === "timeline" && (
            <div className="space-y-8">
              <Composer onAdd={addEntry} />
              <Timeline
                entries={entries}
                onUpdate={updateEntry}
                onDelete={deleteEntry}
              />
            </div>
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
              interviews={interviews}
              iterations={iterations}
              feedbacks={feedbacks}
              evidence={evidence}
              onAddEvidence={(e) => setEvidence((p) => [e, ...p])}
              onUpdateEvidence={(u) =>
                setEvidence((p) => p.map((e) => (e.id === u.id ? u : e)))
              }
              onDeleteEvidence={(id) =>
                setEvidence((p) => p.filter((e) => e.id !== id))
              }
            />
          )}
          {tab === "report" && <GrowthReport />}
          {tab === "digest" && <ParentDigest />}
        </main>

        <Footer />
      </div>
    </LangProvider>
  );
}
