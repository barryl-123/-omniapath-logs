"use client";

import { TABS, type TabKey } from "./tabs";
import { useLang } from "@/lib/i18n";

// 顶部 tab:active 态用深蓝下划线
export function TabNav({
  active,
  onChange,
}: {
  active: TabKey;
  onChange: (key: TabKey) => void;
}) {
  const { t } = useLang();
  return (
    <nav className="border-b border-brand-line">
      <div className="mx-auto flex max-w-3xl gap-6 overflow-x-auto px-5 sm:px-8">
        {TABS.map((tab) => {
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
        })}
      </div>
    </nav>
  );
}
