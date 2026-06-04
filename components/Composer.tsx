"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { EntryType } from "@/data/types";
import type { NewEntryDraft } from "@/lib/repo";
import { ENTRY_TYPE_LABELS, ENTRY_TYPE_ORDER } from "@/data/labels";

// 记录器:正文 + 类型选择 + 关键数据(逗号分隔,可空) + 提交。提交写入 Supabase。
export function Composer({
  onAdd,
}: {
  onAdd: (draft: NewEntryDraft) => Promise<boolean>;
}) {
  const [text, setText] = useState("");
  const [type, setType] = useState<EntryType>("progress");
  const [metricsInput, setMetricsInput] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const canSubmit = text.trim().length > 0 && !submitting;

  async function handleSubmit() {
    if (text.trim().length === 0 || submitting) return;
    setSubmitting(true);

    const metrics = metricsInput
      .split(/[,，]/) // 半角或全角逗号都支持
      .map((m) => m.trim())
      .filter(Boolean);

    const ok = await onAdd({ type, text: text.trim(), metrics, day: "今天" });

    setSubmitting(false);
    if (ok) {
      setText("");
      setMetricsInput("");
      setType("progress");
    }
  }

  return (
    <div className="border border-brand-line p-4 sm:p-5">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="今天有什么进展?写下来——一句话也可以。"
        rows={3}
        className="w-full resize-none border-0 bg-transparent p-0 text-[15px] leading-relaxed text-brand-ink placeholder:text-brand-gray focus:outline-none"
      />

      {/* 类型选择器 */}
      <div className="mt-3 flex flex-wrap gap-2">
        {ENTRY_TYPE_ORDER.map((t) => {
          const active = t === type;
          return (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={`rounded-[4px] border px-2.5 py-1 text-[13px] transition-colors ${
                active
                  ? "border-brand-blue bg-brand-blue text-white"
                  : "border-brand-line bg-white text-brand-gray hover:border-brand-blue-light hover:text-brand-ink"
              }`}
            >
              {ENTRY_TYPE_LABELS[t]}
            </button>
          );
        })}
      </div>

      {/* 关键数据 + 提交 */}
      <div className="mt-3 flex flex-col gap-3 border-t border-brand-line pt-3 sm:flex-row sm:items-center">
        <input
          value={metricsInput}
          onChange={(e) => setMetricsInput(e.target.value)}
          placeholder="关键数据(可选,逗号分隔,如:8 笔成交, ¥320 GMV)"
          className="min-w-0 flex-1 border border-brand-line px-3 py-2 text-[13px] text-brand-ink placeholder:text-brand-gray focus:border-brand-blue focus:outline-none"
        />
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="inline-flex items-center justify-center gap-1.5 bg-brand-blue px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-blue-light disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus size={16} strokeWidth={2} />
          {submitting ? "记录中…" : "记录"}
        </button>
      </div>
    </div>
  );
}
