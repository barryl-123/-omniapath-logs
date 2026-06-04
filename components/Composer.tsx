"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { EntryType, LogEntry } from "@/data/types";
import { ENTRY_TYPE_ORDER } from "@/data/labels";
import { useLang } from "@/lib/i18n";

// 记录器:正文 + 类型选择 + 关键数据(逗号分隔,可空) + 提交。本版写入本地 state。
export function Composer({ onAdd }: { onAdd: (entry: LogEntry) => void }) {
  const { t } = useLang();
  const [text, setText] = useState("");
  const [type, setType] = useState<EntryType>("progress");
  const [metricsInput, setMetricsInput] = useState("");

  const canSubmit = text.trim().length > 0;

  function handleSubmit() {
    if (!canSubmit) return;

    const metrics = metricsInput
      .split(/[,，]/) // 半角或全角逗号都支持
      .map((m) => m.trim())
      .filter(Boolean);

    const entry: LogEntry = {
      id: crypto.randomUUID(),
      studentId: "s1",
      day: t("today"),
      createdAt: new Date().toISOString(),
      type,
      text: text.trim(),
      metrics: metrics.length > 0 ? metrics : undefined,
    };

    onAdd(entry);
    setText("");
    setMetricsInput("");
    setType("progress");
  }

  return (
    <div className="border border-brand-line p-4 sm:p-5">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={t("composer_ph")}
        rows={3}
        className="w-full resize-none border-0 bg-transparent p-0 text-[15px] leading-relaxed text-brand-ink placeholder:text-brand-gray focus:outline-none"
      />

      {/* 类型选择器 */}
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

      {/* 关键数据 + 提交 */}
      <div className="mt-3 flex flex-col gap-3 border-t border-brand-line pt-3 sm:flex-row sm:items-center">
        <input
          value={metricsInput}
          onChange={(e) => setMetricsInput(e.target.value)}
          placeholder={t("metrics_ph")}
          className="min-w-0 flex-1 border border-brand-line px-3 py-2 text-[13px] text-brand-ink placeholder:text-brand-gray focus:border-brand-blue focus:outline-none"
        />
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="inline-flex items-center justify-center gap-1.5 bg-brand-blue px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-blue-light disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus size={16} strokeWidth={2} />
          {t("btn_record")}
        </button>
      </div>
    </div>
  );
}
