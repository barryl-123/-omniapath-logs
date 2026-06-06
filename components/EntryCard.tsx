"use client";

import { useState } from "react";
import {
  Pencil,
  Trash2,
  Lightbulb,
  Target,
  RefreshCw,
  Trophy,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { EntryType, LogEntry } from "@/data/types";
import { ENTRY_TYPE_ORDER } from "@/data/labels";
import { MetricChip } from "./MetricChip";
import { useLang } from "@/lib/i18n";

const TYPE_ICON: Record<EntryType, LucideIcon> = {
  idea: Lightbulb,
  progress: Target,
  iterate: RefreshCw,
  milestone: Trophy,
  review: Sparkles,
};

// 一条记录:时间线轨道 + 内容,可编辑 / 删除。
export function EntryCard({
  entry,
  isLast,
  onUpdate,
  onDelete,
}: {
  entry: LogEntry;
  isLast: boolean;
  onUpdate: (e: LogEntry) => void;
  onDelete: (id: string) => void;
}) {
  const { t } = useLang();
  const [editing, setEditing] = useState(false);
  const isMilestone = entry.type === "milestone";
  const Icon = TYPE_ICON[entry.type];

  return (
    <div className="relative flex gap-4 pb-8 last:pb-0">
      {/* 轨道:类型图标节点 */}
      <div className="relative flex w-7 flex-none justify-center">
        {!isLast && (
          <span
            className="absolute top-7 bottom-0 left-1/2 w-px -translate-x-1/2 bg-brand-line"
            aria-hidden
          />
        )}
        <span
          className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-full ring-4 ring-white ${
            isMilestone
              ? "motion-pulse bg-brand-blue text-white"
              : "border border-brand-line bg-white text-brand-gray"
          }`}
          aria-hidden
        >
          <Icon size={14} strokeWidth={1.9} />
        </span>
      </div>

      {/* 内容 */}
      <div className="min-w-0 flex-1">
        {editing ? (
          <EntryEditor
            entry={entry}
            onSave={(u) => {
              onUpdate(u);
              setEditing(false);
            }}
            onCancel={() => setEditing(false)}
            onDelete={() => {
              onDelete(entry.id);
              setEditing(false);
            }}
          />
        ) : (
          <>
            <div className="flex items-center gap-2.5">
              <span className="text-sm font-semibold text-brand-ink">
                {entry.day}
              </span>
              <span className="inline-flex items-center rounded-[4px] bg-[#f2f2f2] px-2 py-0.5 text-xs text-brand-gray">
                {t(`type_${entry.type}`)}
              </span>
              <span className="ml-auto flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  aria-label="edit"
                  className="text-brand-gray transition-colors hover:text-brand-blue"
                >
                  <Pencil size={13} strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(entry.id)}
                  aria-label="delete"
                  className="text-brand-gray transition-colors hover:text-brand-ink"
                >
                  <Trash2 size={13} strokeWidth={1.75} />
                </button>
              </span>
            </div>

            <p className="mt-2 text-[15px] leading-relaxed text-brand-ink">
              {entry.text}
            </p>

            {entry.media &&
              (entry.media.type === "video" ? (
                <video
                  src={entry.media.url}
                  controls
                  className="mt-3 aspect-[16/10] w-full max-w-sm rounded-[4px] border border-brand-line bg-black object-cover"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={entry.media.url}
                  alt=""
                  className="mt-3 aspect-[16/10] w-full max-w-sm rounded-[4px] border border-brand-line object-cover"
                />
              ))}

            {entry.metrics && entry.metrics.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {entry.metrics.map((m) => (
                  <MetricChip key={m} label={m} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function EntryEditor({
  entry,
  onSave,
  onCancel,
  onDelete,
}: {
  entry: LogEntry;
  onSave: (e: LogEntry) => void;
  onCancel: () => void;
  onDelete: () => void;
}) {
  const { t } = useLang();
  const [text, setText] = useState(entry.text);
  const [type, setType] = useState<EntryType>(entry.type);
  const [metricsInput, setMetricsInput] = useState(
    (entry.metrics ?? []).join(", "),
  );

  const canSave = text.trim().length > 0;

  function save() {
    if (!canSave) return;
    const metrics = metricsInput
      .split(/[,，]/)
      .map((m) => m.trim())
      .filter(Boolean);
    onSave({
      ...entry,
      type,
      text: text.trim(),
      metrics: metrics.length > 0 ? metrics : undefined,
    });
  }

  return (
    <div className="rounded-md border border-brand-line p-3">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        placeholder={t("composer_ph")}
        className="w-full resize-none border-0 bg-transparent p-0 text-[15px] leading-relaxed text-brand-ink placeholder:text-brand-gray focus:outline-none"
      />

      <div className="mt-3 flex flex-wrap gap-2">
        {ENTRY_TYPE_ORDER.map((tp) => {
          const active = tp === type;
          return (
            <button
              key={tp}
              type="button"
              onClick={() => setType(tp)}
              className={`rounded-[4px] border px-2.5 py-1 text-[13px] transition-colors ${
                active
                  ? "border-brand-blue bg-brand-blue text-white"
                  : "border-brand-line bg-white text-brand-gray hover:border-brand-blue-light hover:text-brand-ink"
              }`}
            >
              {t(`type_${tp}`)}
            </button>
          );
        })}
      </div>

      <input
        value={metricsInput}
        onChange={(e) => setMetricsInput(e.target.value)}
        placeholder={t("metrics_ph")}
        className="mt-3 w-full border border-brand-line px-3 py-2 text-[13px] text-brand-ink placeholder:text-brand-gray focus:border-brand-blue focus:outline-none"
      />

      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={save}
          disabled={!canSave}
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
        <button
          type="button"
          onClick={onDelete}
          className="ml-auto inline-flex items-center gap-1 px-2 py-2 text-[13px] text-brand-gray transition-colors hover:text-brand-ink"
        >
          <Trash2 size={13} strokeWidth={1.75} />
          {t("del")}
        </button>
      </div>
    </div>
  );
}
