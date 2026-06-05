"use client";

import { useState, type ReactNode } from "react";
import { Pencil } from "lucide-react";
import { project } from "@/data/seed";
import { MetricChip } from "./MetricChip";
import { EvidenceBlock } from "./EvidenceBlock";
import { GenerateBar } from "./GenerateBar";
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

// 作品集:7-section 结构,每节可编辑 + 可上传证据;三节由「过程记录」动态补充。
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
      <div className="border-b border-brand-line pb-5">
        <h2 className="text-xl font-semibold text-brand-ink">{project.name}</h2>
        <p className="mt-1.5 text-[15px] text-brand-gray">{project.tagline}</p>
      </div>

      {project.outcomes.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-medium text-brand-gray">{t("outcomes")}</h3>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.outcomes.map((o) => (
              <MetricChip key={o} label={o} />
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 border-t border-brand-line">
        {sections.map((s, i) => (
          <section key={s.title} className="border-b border-brand-line py-5">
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
              {editingIndex !== i && (
                <button
                  type="button"
                  onClick={() => setEditingIndex(i)}
                  aria-label="edit"
                  className="ml-auto text-brand-gray transition-colors hover:text-brand-blue"
                >
                  <Pencil size={13} strokeWidth={1.75} />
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
              <p className="mt-2 text-[15px] leading-relaxed text-brand-ink">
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
    <div className="mt-2 border border-brand-line p-3">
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
          className="bg-brand-blue px-3 py-2 text-[13px] font-medium text-white transition-colors hover:bg-brand-blue-light disabled:cursor-not-allowed disabled:opacity-40"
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
    <div className="mt-3 border-l-2 border-brand-line pl-4">
      <p className="text-xs font-medium text-brand-gray">
        {t("from_process")} · {label}
      </p>
      <ul className="mt-2 space-y-2 text-[14px]">{children}</ul>
    </div>
  );
}
