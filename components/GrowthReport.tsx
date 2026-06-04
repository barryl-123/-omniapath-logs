import type { Capability } from "@/data/types";

// 成长报告:证据导向,不打分、不评级。本版静态。已展现=深蓝标签,发展中=灰色标签。
export function GrowthReport({ capabilities }: { capabilities: Capability[] }) {
  if (capabilities.length === 0) {
    return (
      <p className="text-sm leading-relaxed text-brand-gray">
        记录还不够,先在时间线上积累几条。
      </p>
    );
  }

  return (
    <div>
      <p className="border border-brand-line bg-[#fafafa] px-4 py-3 text-sm leading-relaxed text-brand-gray">
        这份报告不给孩子打分。它记录学生在真实项目中做了什么,以及这些行为指向的能力。每一条都能追溯到他自己的记录。
      </p>

      <div className="mt-2 border-t border-brand-line">
        {capabilities.map((c) => (
          <div key={c.dimension} className="border-b border-brand-line py-4">
            <div className="flex items-center gap-2.5">
              <h3 className="text-[15px] font-semibold text-brand-ink">
                {c.dimension}
              </h3>
              {c.status === "shown" ? (
                <span className="rounded-[4px] bg-brand-blue px-2 py-0.5 text-xs font-medium text-white">
                  已展现
                </span>
              ) : (
                <span className="rounded-[4px] bg-[#f2f2f2] px-2 py-0.5 text-xs font-medium text-brand-gray">
                  发展中
                </span>
              )}
            </div>
            <p className="mt-2 text-[15px] leading-relaxed text-brand-ink">
              {c.evidence}
            </p>
            <p className="mt-1.5 text-[13px] text-brand-gray">出处 · {c.source}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
