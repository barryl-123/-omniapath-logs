"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { Plus, FileText, Link as LinkIcon, X } from "lucide-react";
import type { EvidenceCard } from "@/data/types";

const inputCls =
  "w-full border border-brand-line px-3 py-2 text-[13px] text-brand-ink placeholder:text-brand-gray focus:border-brand-blue focus:outline-none";

function CardView({ ev }: { ev: EvidenceCard }) {
  if (ev.kind === "image" && ev.url) {
    return (
      <figure className="w-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={ev.url}
          alt={ev.title}
          className="h-20 w-24 border border-brand-line object-cover"
        />
        <figcaption
          className="mt-1 truncate text-xs text-brand-gray"
          title={ev.title}
        >
          {ev.title}
        </figcaption>
      </figure>
    );
  }

  const Icon = ev.kind === "link" ? LinkIcon : FileText;
  const body = (
    <span className="inline-flex max-w-[220px] items-center gap-1.5 border border-brand-line px-2.5 py-1.5 text-[13px] text-brand-ink">
      <Icon size={14} strokeWidth={1.75} className="flex-none text-brand-gray" />
      <span className="truncate" title={ev.title}>
        {ev.title}
      </span>
    </span>
  );

  return ev.kind === "link" && ev.url ? (
    <a href={ev.url} target="_blank" rel="noreferrer">
      {body}
    </a>
  ) : (
    body
  );
}

// 某个作品集 section 的证据:展示已上传卡片 + 点开上传(文件 / 图片 / 链接)
export function EvidenceBlock({
  sectionTitle,
  items,
  onAdd,
}: {
  sectionTitle: string;
  items: EvidenceCard[];
  onAdd: (e: EvidenceCard) => void;
}) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  function reset() {
    setTitle("");
    setLink("");
    setOpen(false);
    if (fileRef.current) fileRef.current.value = "";
  }

  function onFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const isImage = file.type.startsWith("image/");
    onAdd({
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      sectionTitle,
      kind: isImage ? "image" : "file",
      title: title.trim() || file.name,
      fileName: file.name,
      url: URL.createObjectURL(file),
    });
    reset();
  }

  function addLink() {
    if (!link.trim()) return;
    onAdd({
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      sectionTitle,
      kind: "link",
      title: title.trim() || link.trim(),
      url: link.trim(),
    });
    reset();
  }

  return (
    <div className="mt-3">
      {items.length > 0 && (
        <div className="mb-3 flex flex-wrap items-start gap-3">
          {items.map((ev) => (
            <CardView key={ev.id} ev={ev} />
          ))}
        </div>
      )}

      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1.5 text-[13px] text-brand-blue transition-colors hover:text-brand-blue-light"
        >
          <Plus size={14} strokeWidth={2} />
          上传证据
        </button>
      ) : (
        <div className="border border-brand-line p-3">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-medium text-brand-ink">
              添加证据 · {sectionTitle}
            </span>
            <button
              type="button"
              onClick={reset}
              className="text-brand-gray transition-colors hover:text-brand-ink"
              aria-label="关闭"
            >
              <X size={15} strokeWidth={1.75} />
            </button>
          </div>

          <input
            className={`${inputCls} mt-2`}
            placeholder="证据标题(可选)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input ref={fileRef} type="file" className="hidden" onChange={onFile} />

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="border border-brand-line px-3 py-2 text-[13px] text-brand-ink transition-colors hover:border-brand-blue-light"
            >
              选择文件 / 图片
            </button>
            <span className="text-xs text-brand-gray">或</span>
            <input
              className={`${inputCls} min-w-[150px] flex-1`}
              placeholder="粘贴链接(原型 / 视频 / 截图)"
              value={link}
              onChange={(e) => setLink(e.target.value)}
            />
            <button
              type="button"
              onClick={addLink}
              disabled={!link.trim()}
              className="bg-brand-blue px-3 py-2 text-[13px] font-medium text-white transition-colors hover:bg-brand-blue-light disabled:cursor-not-allowed disabled:opacity-40"
            >
              加链接
            </button>
          </div>
          <p className="mt-2 text-xs text-brand-gray">
            文档 / 图片 / 音视频链接 / 原型链接都行。(原型阶段不持久化,刷新后清空)
          </p>
        </div>
      )}
    </div>
  );
}
