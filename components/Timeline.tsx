import type { LogEntry } from "@/data/types";
import { EntryCard } from "./EntryCard";

// 成长时间线:最新在上
export function Timeline({ entries }: { entries: LogEntry[] }) {
  if (entries.length === 0) {
    return (
      <p className="text-sm leading-relaxed text-brand-gray">
        还没有记录。写下你项目的第一条进展,开始你的成长时间线。
      </p>
    );
  }

  return (
    <ol>
      {entries.map((entry, i) => (
        <EntryCard
          key={entry.id}
          entry={entry}
          isLast={i === entries.length - 1}
        />
      ))}
    </ol>
  );
}
