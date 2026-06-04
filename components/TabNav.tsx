import { TABS, type TabKey } from "./tabs";

// 顶部 tab:active 态用深蓝下划线
export function TabNav({
  active,
  onChange,
}: {
  active: TabKey;
  onChange: (key: TabKey) => void;
}) {
  return (
    <nav className="border-b border-brand-line">
      <div className="mx-auto flex max-w-3xl gap-6 overflow-x-auto px-5 sm:px-8">
        {TABS.map((t) => {
          const isActive = t.key === active;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => onChange(t.key)}
              className={`-mb-px whitespace-nowrap border-b-2 py-3 text-sm transition-colors ${
                isActive
                  ? "border-brand-blue font-medium text-brand-ink"
                  : "border-transparent text-brand-gray hover:text-brand-ink"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
