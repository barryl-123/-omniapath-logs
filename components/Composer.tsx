"use client";

import { useState, useRef, type ChangeEvent } from "react";
import { Plus, ImagePlus, X } from "lucide-react";
import type {
  EntryType,
  LogEntry,
  EvidenceCard,
  PortfolioSection,
} from "@/data/types";
import type { FeedPost } from "@/data/feed";
import { ENTRY_TYPE_ORDER } from "@/data/labels";
import { useLang } from "@/lib/i18n";

type Media = { kind: "image" | "video"; url: string; name: string };

// 每条 entry 默认映射到作品集对应 section(可手动改)
const TYPE_SECTION: Record<EntryType, string> = {
  idea: "Project Overview",
  progress: "Build & Iteration",
  iterate: "Build & Iteration",
  milestone: "Build & Iteration",
  review: "Reflection & Growth",
};

// 记录器:正文 + 类型 + 关键数据 + 图片/视频 →
// 同时进时间线 & **自动沉淀成作品集对应章节的证据**(Post → Portfolio)。
export function Composer({
  onAdd,
  sections,
  onAddEvidence,
  onPublishFeed,
}: {
  onAdd: (entry: LogEntry) => void;
  sections: PortfolioSection[];
  onAddEvidence: (e: EvidenceCard) => void;
  onPublishFeed?: (p: FeedPost) => void;
}) {
  const { t, lang } = useLang();
  const [text, setText] = useState("");
  const [type, setType] = useState<EntryType>("progress");
  const [metricsInput, setMetricsInput] = useState("");
  const [media, setMedia] = useState<Media | null>(null);
  const [section, setSection] = useState<string>(TYPE_SECTION.progress);
  const [touched, setTouched] = useState(false);
  const [sank, setSank] = useState<string | null>(null);
  const [toFeed, setToFeed] = useState(true);
  const fileRef = useRef<HTMLInputElement>(null);

  const canSubmit = text.trim().length > 0 || !!media;
  const labelOf = (title: string) => {
    const s = sections.find((x) => x.title === title);
    return s ? (lang === "zh" ? s.subtitle : s.title) : title;
  };

  function changeType(tp: EntryType) {
    setType(tp);
    if (!touched) setSection(TYPE_SECTION[tp]);
  }
  function pickMedia(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setMedia({
      kind: f.type.startsWith("video/") ? "video" : "image",
      url: URL.createObjectURL(f),
      name: f.name,
    });
    e.target.value = "";
  }

  function handleSubmit() {
    if (!canSubmit) return;
    const body = text.trim();
    const metrics = metricsInput
      .split(/[,，]/)
      .map((m) => m.trim())
      .filter(Boolean);

    onAdd({
      id: crypto.randomUUID(),
      studentId: "s1",
      day: t("today"),
      createdAt: new Date().toISOString(),
      type,
      text: body || (media ? media.name : ""),
      metrics: metrics.length > 0 ? metrics : undefined,
      media: media ? { type: media.kind, url: media.url } : undefined,
    });

    // Post → Portfolio:同一条内容沉淀成作品集对应 section 的证据
    onAddEvidence({
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      sectionTitle: section,
      kind: media ? media.kind : "note",
      title: body || (media ? media.name : ""),
      fileName: media?.name,
      url: media?.url,
    });

    // 同时发到 cohort 动态(三处同步)
    if (toFeed && onPublishFeed) {
      onPublishFeed({
        id: `me-${crypto.randomUUID()}`,
        author: "你",
        project: "我的项目",
        day: t("today"),
        kind: t(`type_${type}`),
        text: body || (media ? media.name : ""),
        media: media ? { type: media.kind, url: media.url } : undefined,
        reactions: { useful: 0, respect: 0, smart_pivot: 0, want_more: 0 },
      });
    }

    setSank(labelOf(section));
    setText("");
    setMetricsInput("");
    setMedia(null);
    setType("progress");
    setTouched(false);
    setSection(TYPE_SECTION.progress);
  }

  return (
    <div className="rounded-lg border border-brand-line p-4 sm:p-5">
      <textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          if (sank) setSank(null);
        }}
        placeholder={t("composer_ph")}
        rows={3}
        className="w-full resize-none border-0 bg-transparent p-0 text-[15px] leading-relaxed text-brand-ink placeholder:text-brand-gray focus:outline-none"
      />

      {media && (
        <div className="relative mt-2 overflow-hidden rounded-[4px] border border-brand-line">
          {media.kind === "video" ? (
            <video
              src={media.url}
              muted
              className="aspect-[16/10] w-full bg-black object-cover"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={media.url}
              alt="预览"
              className="aspect-[16/10] w-full object-cover"
            />
          )}
          <button
            type="button"
            onClick={() => setMedia(null)}
            aria-label="移除"
            className="tap absolute right-2 top-2 rounded-full bg-black/55 p-1 text-white hover:bg-black/75"
          >
            <X size={14} strokeWidth={2} />
          </button>
        </div>
      )}

      {/* 类型选择器 */}
      <div className="mt-3 flex flex-wrap gap-2">
        {ENTRY_TYPE_ORDER.map((tp) => {
          const active = tp === type;
          return (
            <button
              key={tp}
              type="button"
              onClick={() => changeType(tp)}
              className={`tap rounded-[4px] border px-2.5 py-1 text-[13px] transition-colors ${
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

      {/* 图片/视频 + 沉淀到作品集 */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <input
          ref={fileRef}
          type="file"
          accept="image/*,video/*"
          className="hidden"
          onChange={pickMedia}
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="tap inline-flex items-center gap-1.5 rounded-[4px] border border-brand-line px-2.5 py-1 text-[13px] text-brand-gray transition-colors hover:border-brand-blue-light hover:text-brand-ink"
        >
          <ImagePlus size={14} strokeWidth={1.75} />
          {t("cmp_add_media")}
        </button>
        <span className="ml-auto text-[13px] text-brand-gray">
          {t("cmp_sink_to")}
        </span>
        <select
          value={section}
          onChange={(e) => {
            setSection(e.target.value);
            setTouched(true);
          }}
          className="rounded-[4px] border border-brand-line bg-white px-2 py-1 text-[13px] text-brand-ink focus:border-brand-blue focus:outline-none"
        >
          {sections.map((s) => (
            <option key={s.title} value={s.title}>
              {lang === "zh" ? s.subtitle : s.title}
            </option>
          ))}
        </select>
      </div>

      <label className="mt-2 flex w-fit cursor-pointer items-center gap-2 text-[13px] text-brand-gray">
        <input
          type="checkbox"
          checked={toFeed}
          onChange={(e) => setToFeed(e.target.checked)}
          className="h-3.5 w-3.5 accent-brand-blue"
        />
        同时发到 cohort 动态
      </label>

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
          className="tap inline-flex items-center justify-center gap-1.5 bg-brand-blue px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-blue-light disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus size={16} strokeWidth={2} />
          {t("btn_record")}
        </button>
      </div>

      {sank && (
        <p className="mt-2 text-xs font-medium text-brand-blue">
          {t("cmp_sank").replace("{s}", sank)}
        </p>
      )}
    </div>
  );
}
