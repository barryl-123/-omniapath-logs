"use client";

import { useState } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { TabNav } from "./TabNav";
import { Composer } from "./Composer";
import { Timeline } from "./Timeline";
import { Portfolio } from "./Portfolio";
import { GrowthReport } from "./GrowthReport";
import { ParentDigest } from "./ParentDigest";
import { type TabKey } from "./tabs";
import { createClient } from "@/lib/supabase/client";
import { createEntry, type NewEntryDraft } from "@/lib/repo";
import type { Student, Project, LogEntry, Capability } from "@/data/types";
import type { DigestContent } from "@/data/reports";

export function App({
  student,
  project,
  initialEntries,
  capabilities,
  digest,
}: {
  student: Student;
  project: Project | null;
  initialEntries: LogEntry[];
  capabilities: Capability[];
  digest: DigestContent | null;
}) {
  const [tab, setTab] = useState<TabKey>("timeline");
  const [entries, setEntries] = useState<LogEntry[]>(initialEntries);
  const [supabase] = useState(() => createClient());

  // Composer 提交 → 写入 Supabase(student_id 恒为当前登录用户)→ 即时插到顶部
  async function addEntry(draft: NewEntryDraft): Promise<boolean> {
    const saved = await createEntry(supabase, student.id, draft);
    if (!saved) return false;
    setEntries((prev) => [saved, ...prev]);
    setTab("timeline");
    return true;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header student={student} projectName={project?.name} />
      <TabNav active={tab} onChange={setTab} />

      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-8 sm:px-8">
        {tab === "timeline" && (
          <div className="space-y-8">
            <Composer onAdd={addEntry} />
            <Timeline entries={entries} />
          </div>
        )}
        {tab === "portfolio" && <Portfolio project={project} />}
        {tab === "report" && <GrowthReport capabilities={capabilities} />}
        {tab === "digest" && (
          <ParentDigest digest={digest} studentName={student.name} />
        )}
      </main>

      <Footer />
    </div>
  );
}
