"use client";

import { useState, type ReactNode } from "react";
import { Pencil, CheckCircle2 } from "lucide-react";
import { project, student } from "@/data/seed";
import { EvidenceBlock } from "./EvidenceBlock";
import { GenerateBar } from "./GenerateBar";
import { Reveal } from "./Reveal";
import { useLang } from "@/lib/i18n";
import type {
  InterviewLog,
  IterationEvent,
  FeedbackItem,
  EvidenceCard,
  PortfolioSection,
} from "@/data/types";

const SRC_KEY: Record<string, string> = {
  用户: "src_user",
  导师: "src_mentor",
  AI: "src_ai",
  自我: "src_self",
};

// 作品集:封面 + 成果亮点 + 卡片式 7-section(可编辑 + 可上传证据);三节由「过程记录」动态补充。
export function Portfolio({
  sections,
  onUpdateSection,
  onRegenerate,
  interviews,
  iterations,
  feedbacks,
  evidence,
  onAddEvidence,
  onUpdateEvidence,
  onDeleteEvidence,
}: {
  sections: PortfolioSection[];
  onUpdateSection: (index: number, body: string) => void;
  onRegenerate: () => void;
  interviews: InterviewLog[];
  iterations: IterationEvent[];
  feedbacks: FeedbackItem[];
  evidence: EvidenceCard[];
  onAddEvidence: (e: EvidenceCard) => void;
  onUpdateEvidence: (e: EvidenceCard) => void;
  onDeleteEvidence: (id: string) => void;
}) {
  const { t, lang } = useLang();
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  return (
    <div>
      <GenerateBar onRegenerate={onRegenerate} />

      {/* 封面 */}
      <div className="overflow-hidden rounded-lg border border-brand-line">
        <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:p-7">
          <div
            className="flex h-20 w-20 flex-none items-center justify-center rounded-lg text-4xl font-bold lowercase text-white shadow-sm"
            style={{
              backgroundImage:
                "radial-gradient(circle at 30% 25%, #4a9eff, #0046e0 60%, #0035ad 100%)",
            }}
          >
            {project.name.charAt(0)}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">
              {t("pf_kicker")}
            </p>
            <h2 className="mt-1 text-3xl font-bold tracking-tight text-brand-ink">
              {project.name}
            </h2>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-brand-gray">
              {project.tagline}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-brand-gray">
              <span className="font-medium text-brand-ink">{student.name}</span>
              <span>·</span>
              <span>{student.program}</span>
              <span>·</span>
              <span>{t("pf_built_in")}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 成果亮点 */}
      {project.outcomes.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-medium text-brand-gray">
            {t("pf_highlights")}
          </h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {project.outcomes.map((o) => (
              <div
                key={o}
                className="rounded-lg border border-brand-line bg-brand-tint/40 p-4"
              >
                <CheckCircle2
                  size={18}
                  strokeWidth={2}
                  className="text-brand-blue"
                />
                <p className="mt-2 text-[14px] font-medium leading-snug text-brand-ink">
                  {o}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 章节卡片 */}
      <div className="mt-6 space-y-4">
        {sections.map((s, i) => (
          <Reveal key={s.title} delay={Math.min(i, 6) * 50}>
            <section className="rounded-lg border border-brand-line bg-white p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 flex-none items-center justify-center rounded-md bg-brand-tint text-[13px] font-bold tabular-nums text-brand-blue">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold leading-tight text-brand-ink">
                  {s.title}
                </h3>
                {lang === "zh" && (
                  <p className="text-xs text-brand-gray">{s.subtitle}</p>
                )}
              </div>
              {editingIndex !== i && (
                <button
                  type="button"
                  onClick={() => setEditingIndex(i)}
                  aria-label="edit"
                  className="ml-auto flex-none text-brand-gray transition-colors hover:text-brand-blue"
                >
                  <Pencil size={14} strokeWidth={1.75} />
                </button>
              )}
            </div>

            {editingIndex === i ? (
              <SectionEditor
                body={s.body}
                onSave={(body) => {
                  onUpdateSection(i, body);
                  setEditingIndex(null);
                }}
                onCancel={() => setEditingIndex(null)}
              />
            ) : (
              <p className="mt-3 text-[15px] leading-relaxed text-brand-ink">
                {s.body}
              </p>
            )}

            {s.title === "User Discovery" && interviews.length > 0 && (
              <DynamicList
                label={t("ic_interviews").replace(
                  "{n}",
                  String(interviews.length),
                )}
              >
                {interviews.map((it) => (
                  <li key={it.id} className="leading-relaxed">
                    <span className="font-medium text-brand-ink">
                      {it.intervieweeType}
                    </span>
                    <span className="text-brand-gray">
                      （{it.acquainted ? t("opt_know") : t("opt_stranger")}）—{" "}
                      {it.goal}
                    </span>
                    {it.keyQuotes && (
                      <span className="block text-brand-ink">{it.keyQuotes}</span>
                    )}
                    {it.painPoints && (
                      <span className="block text-brand-gray">
                        {t("lbl_pain")}
                        {it.painPoints}
                      </span>
                    )}
                  </li>
                ))}
              </DynamicList>
            )}

            {s.title === "Build & Iteration" && iterations.length > 0 && (
              <DynamicList
                label={t("ic_iterations").replace(
                  "{n}",
                  String(iterations.length),
                )}
              >
                {iterations.map((it) => (
                  <li key={it.id} className="leading-relaxed">
                    <span className="font-medium text-brand-ink">
                      {it.version}
                    </span>
                    <span className="text-brand-gray">:{it.whatChanged}</span>
                    {it.whyChanged && (
                      <span className="block text-brand-gray">
                        {t("lbl_why")}
                        {it.whyChanged}
                      </span>
                    )}
                    {it.result && (
                      <span className="block text-brand-gray">
                        {t("lbl_result")}
                        {it.result}
                      </span>
                    )}
                  </li>
                ))}
              </DynamicList>
            )}

            {s.title === "Feedback" && feedbacks.length > 0 && (
              <DynamicList
                label={t("ic_feedback").replace("{n}", String(feedbacks.length))}
              >
                {feedbacks.map((it) => (
                  <li key={it.id} className="leading-relaxed">
                    <span className="text-brand-gray">
                      [{t(SRC_KEY[it.source])}]{" "}
                    </span>
                    <span className="text-brand-ink">{it.content}</span>
                    {it.response && (
                      <span className="block text-brand-gray">
                        {t("lbl_response")}
                        {it.response}
                        {it.causedIteration ? ` · ${t("badge_iterated")}` : ""}
                      </span>
                    )}
                  </li>
                ))}
              </DynamicList>
            )}

            <EvidenceBlock
              sectionTitle={s.title}
              items={evidence.filter((e) => e.sectionTitle === s.title)}
              onAdd={onAddEvidence}
              onUpdate={onUpdateEvidence}
              onDelete={onDeleteEvidence}
            />
            </section>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function SectionEditor({
  body,
  onSave,
  onCancel,
}: {
  body: string;
  onSave: (body: string) => void;
  onCancel: () => void;
}) {
  const { t } = useLang();
  const [val, setVal] = useState(body);
  return (
    <div className="mt-3 rounded-md border border-brand-line p-3">
      <textarea
        value={val}
        onChange={(e) => setVal(e.target.value)}
        rows={4}
        className="w-full resize-none border-0 bg-transparent p-0 text-[15px] leading-relaxed text-brand-ink placeholder:text-brand-gray focus:outline-none"
      />
      <div className="mt-2 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onSave(val.trim())}
          disabled={!val.trim()}
          className="rounded-md bg-brand-blue px-3 py-2 text-[13px] font-medium text-white transition-colors hover:bg-brand-blue-light disabled:cursor-not-allowed disabled:opacity-40"
        >
          {t("save")}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-2 py-2 text-[13px] text-brand-gray transition-colors hover:text-brand-ink"
        >
          {t("cancel")}
        </button>
      </div>
    </div>
  );
}

function DynamicList({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const { t } = useLang();
  return (
    <div className="mt-4 rounded-md border border-brand-line bg-[#fafbff] p-4">
      <p className="text-xs font-medium text-brand-gray">
        {t("from_process")} · {label}
      </p>
      <ul className="mt-2 space-y-2 text-[14px]">{children}</ul>
    </div>
  );
}
