import type { Project } from "@/data/types";
import { MetricChip } from "./MetricChip";

const FIELDS: { key: keyof Project; label: string }[] = [
  { key: "problem", label: "问题" },
  { key: "validation", label: "验证" },
  { key: "solution", label: "方案" },
  { key: "mvp", label: "MVP" },
  { key: "businessModel", label: "商业模式" },
  { key: "learnings", label: "收获" },
];

// 作品集:按 Project 字段结构化展示
export function Portfolio({ project }: { project: Project | null }) {
  if (!project) {
    return (
      <p className="text-sm leading-relaxed text-brand-gray">
        项目作品集还没建立。
      </p>
    );
  }

  return (
    <div>
      <div className="border-b border-brand-line pb-5">
        <h2 className="text-xl font-semibold text-brand-ink">{project.name}</h2>
        {project.tagline && (
          <p className="mt-1.5 text-[15px] text-brand-gray">{project.tagline}</p>
        )}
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

      <dl className="mt-2 border-t border-brand-line">
        {FIELDS.map((f) => (
          <div
            key={f.key as string}
            className="grid grid-cols-1 gap-1 border-b border-brand-line py-4 sm:grid-cols-[110px_1fr] sm:gap-6"
          >
            <dt className="text-sm font-medium text-brand-gray">{f.label}</dt>
            <dd className="text-[15px] leading-relaxed text-brand-ink">
              {(project[f.key] as string) || "—"}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
