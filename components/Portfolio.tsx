import type { ReactNode } from "react";
import { project, portfolioSections } from "@/data/seed";
import { MetricChip } from "./MetricChip";
import { EvidenceBlock } from "./EvidenceBlock";
import type {
  InterviewLog,
  IterationEvent,
  FeedbackItem,
  EvidenceCard,
} from "@/data/types";

// 作品集:7-section 结构。
// · User Discovery / Build & Iteration / Feedback 三节由「过程记录」动态补充
// · 每个 section 都能点「上传证据」挂多媒体证据(portfolio = 过程的副产品)
export function Portfolio({
  interviews,
  iterations,
  feedbacks,
  evidence,
  onAddEvidence,
}: {
  interviews: InterviewLog[];
  iterations: IterationEvent[];
  feedbacks: FeedbackItem[];
  evidence: EvidenceCard[];
  onAddEvidence: (e: EvidenceCard) => void;
}) {
  return (
    <div>
      <div className="border-b border-brand-line pb-5">
        <h2 className="text-xl font-semibold text-brand-ink">{project.name}</h2>
        <p className="mt-1.5 text-[15px] text-brand-gray">{project.tagline}</p>
      </div>

      {project.outcomes.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-medium text-brand-gray">成果</h3>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.outcomes.map((o) => (
              <MetricChip key={o} label={o} />
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 border-t border-brand-line">
        {portfolioSections.map((s, i) => (
          <section key={s.title} className="border-b border-brand-line py-5">
            <div className="flex items-baseline gap-2.5">
              <span className="text-xs font-medium tabular-nums text-brand-gray">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-[15px] font-semibold text-brand-ink">
                {s.title}
              </h3>
              <span className="text-xs text-brand-gray">{s.subtitle}</span>
            </div>
            <p className="mt-2 text-[15px] leading-relaxed text-brand-ink">
              {s.body}
            </p>

            {s.title === "User Discovery" && interviews.length > 0 && (
              <DynamicList label={`${interviews.length} 次访谈记录`}>
                {interviews.map((it) => (
                  <li key={it.id} className="leading-relaxed">
                    <span className="font-medium text-brand-ink">
                      {it.intervieweeType}
                    </span>
                    <span className="text-brand-gray">
                      （{it.acquainted ? "认识" : "不认识"}）— {it.goal}
                    </span>
                    {it.keyQuotes && (
                      <span className="block text-brand-ink">{it.keyQuotes}</span>
                    )}
                    {it.painPoints && (
                      <span className="block text-brand-gray">
                        痛点:{it.painPoints}
                      </span>
                    )}
                  </li>
                ))}
              </DynamicList>
            )}

            {s.title === "Build & Iteration" && iterations.length > 0 && (
              <DynamicList label={`${iterations.length} 次迭代`}>
                {iterations.map((it) => (
                  <li key={it.id} className="leading-relaxed">
                    <span className="font-medium text-brand-ink">
                      {it.version}
                    </span>
                    <span className="text-brand-gray">:{it.whatChanged}</span>
                    {it.whyChanged && (
                      <span className="block text-brand-gray">
                        因:{it.whyChanged}
                      </span>
                    )}
                    {it.result && (
                      <span className="block text-brand-gray">
                        结果:{it.result}
                      </span>
                    )}
                  </li>
                ))}
              </DynamicList>
            )}

            {s.title === "Feedback" && feedbacks.length > 0 && (
              <DynamicList label={`${feedbacks.length} 条反馈闭环`}>
                {feedbacks.map((it) => (
                  <li key={it.id} className="leading-relaxed">
                    <span className="text-brand-gray">[{it.source}] </span>
                    <span className="text-brand-ink">{it.content}</span>
                    {it.response && (
                      <span className="block text-brand-gray">
                        回应:{it.response}
                        {it.causedIteration ? " · 已迭代" : ""}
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
            />
          </section>
        ))}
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
  return (
    <div className="mt-3 border-l-2 border-brand-line pl-4">
      <p className="text-xs font-medium text-brand-gray">来自过程记录 · {label}</p>
      <ul className="mt-2 space-y-2 text-[14px]">{children}</ul>
    </div>
  );
}
