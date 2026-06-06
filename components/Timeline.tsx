"use client";

import type { LogEntry } from "@/data/types";
import { EntryCard } from "./EntryCard";
import { Reveal } from "./Reveal";
import { useLang } from "@/lib/i18n";

// 成长时间线:最新在上;每条入场浮现(living path)
export function Timeline({
  entries,
  onUpdate,
  onDelete,
}: {
  entries: LogEntry[];
  onUpdate: (e: LogEntry) => void;
  onDelete: (id: string) => void;
}) {
  const { t } = useLang();
  if (entries.length === 0) {
    return (
      <p className="text-sm leading-relaxed text-brand-gray">
        {t("timeline_empty")}
      </p>
    );
  }

  return (
    <div>
      {entries.map((entry, i) => (
        <Reveal key={entry.id}>
          <EntryCard
            entry={entry}
            isLast={i === entries.length - 1}
            onUpdate={onUpdate}
            onDelete={onDelete}
          />
        </Reveal>
      ))}
    </div>
  );
}
