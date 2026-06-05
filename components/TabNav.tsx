"use client";

import { TABS, type TabKey } from "./tabs";
import { useLang } from "@/lib/i18n";

// 顶部 tab,分成「录入(input)」与「产出 · AI(output)」两组
export function TabNav({
  active,
  onChange,
}: {
  active: TabKey;
  onChange: (key: TabKey) => void;
}) {
  const { t } = useLang();
  const input = TABS.filter((x) => x.group === "input");
  const output = TABS.filter((x) => x.group === "output");

  const renderTab = (tab: { key: TabKey }) => {
    const isActive = tab.key === active;
    return (
      <button
        key={tab.key}
        type="button"
        onClick={() => onChange(tab.key)}
        className={`-mb-px whitespace-nowrap border-b-2 py-3 text-sm transition-colors ${
          isActive
            ? "border-brand-blue font-medium text-brand-ink"
            : "border-transparent text-brand-gray hover:text-brand-ink"
        }`}
      >
        {t(`tab_${tab.key}`)}
      </button>
    );
  };

  return (
    <nav className="border-b border-brand-line">
      <div className="mx-auto flex max-w-3xl items-center gap-4 overflow-x-auto px-5 sm:px-8">
        <span className="whitespace-nowrap text-xs font-medium text-brand-gray">
          {t("grp_input")}
        </span>
        <div className="flex gap-5">{input.map(renderTab)}</div>

        <span className="mx-1 h-4 w-px flex-none bg-brand-line" aria-hidden />

        <span className="whitespace-nowrap text-xs font-medium text-brand-gray">
          {t("grp_output")}
        </span>
        <div className="flex gap-5">{output.map(renderTab)}</div>
      </div>
    </nav>
  );
}
