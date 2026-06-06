"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { Plus, FileText, Link as LinkIcon, X, Pencil, Trash2 } from "lucide-react";
import type { EvidenceCard } from "@/data/types";
import { useLang } from "@/lib/i18n";

const inputCls =
  "w-full border border-brand-line px-3 py-2 text-[13px] text-brand-ink placeholder:text-brand-gray focus:border-brand-blue focus:outline-none";

// 已上传证据卡片(只读态)+ 编辑 / 删除入口
function CardView({
  ev,
  onEdit,
  onDelete,
}: {
  ev: EvidenceCard;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const controls = (
    <span className="flex flex-none items-center gap-1">
      <button
        type="button"
        onClick={onEdit}
        className="text-brand-gray transition-colors hover:text-brand-blue"
        aria-label="edit"
      >
        <Pencil size={13} strokeWidth={1.75} />
      </button>
      <button
        type="button"
        onClick={onDelete}
        className="text-brand-gray transition-colors hover:text-brand-ink"
        aria-label="delete"
      >
        <Trash2 size={13} strokeWidth={1.75} />
      </button>
    </span>
  );

  if (ev.kind === "image" && ev.url) {
    return (
      <figure className="w-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={ev.url}
          alt={ev.title}
          className="h-20 w-24 border border-brand-line object-cover"
        />
        <figcaption className="mt-1 flex items-center justify-between gap-1">
          <span className="truncate text-xs text-brand-gray" title={ev.title}>
            {ev.title}
          </span>
          {controls}
        </figcaption>
      </figure>
    );
  }

  if (ev.kind === "video" && ev.url) {
    return (
      <figure className="w-40">
        <video
          src={ev.url}
          controls
          className="h-24 w-40 rounded-[4px] border border-brand-line bg-black object-cover"
        />
        <figcaption className="mt-1 flex items-center justify-between gap-1">
          <span className="truncate text-xs text-brand-gray" title={ev.title}>
            {ev.title}
          </span>
          {controls}
        </figcaption>
      </figure>
    );
  }

  if (ev.kind === "note") {
    return (
      <div className="flex max-w-[280px] items-start gap-1.5 rounded-[4px] border border-brand-line bg-[#fafbff] px-2.5 py-1.5">
        <span className="text-[13px] leading-relaxed text-brand-ink">
          {ev.title}
        </span>
        {controls}
      </div>
    );
  }

  const Icon = ev.kind === "link" ? LinkIcon : FileText;
  return (
    <span className="inline-flex max-w-[260px] items-center gap-1.5 border border-brand-line px-2.5 py-1.5 text-[13px] text-brand-ink">
      <Icon size={14} strokeWidth={1.75} className="flex-none text-brand-gray" />
      {ev.kind === "link" && ev.url ? (
        <a
          href={ev.url}
          target="_blank"
          rel="noreferrer"
          className="truncate hover:text-brand-blue"
          title={ev.title}
        >
          {ev.title}
        </a>
      ) : (
        <span className="truncate" title={ev.title}>
          {ev.title}
        </span>
      )}
      {controls}
    </span>
  );
}

// 编辑态:改标题 / 改链接 / 替换文件 / 删除
function CardEditor({
  ev,
  onSave,
  onCancel,
  onDelete,
}: {
  ev: EvidenceCard;
  onSave: (u: EvidenceCard) => void;
  onCancel: () => void;
  onDelete: () => void;
}) {
  const { t } = useLang();
  const [title, setTitle] = useState(ev.title);
  const [link, setLink] = useState(ev.kind === "link" ? (ev.url ?? "") : "");
  const [patch, setPatch] = useState<Partial<EvidenceCard>>({});
  const fileRef = useRef<HTMLInputElement>(null);

  function onFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const isImage = file.type.startsWith("image/");
    const isVideo = file.type.startsWith("video/");
    setPatch({
      kind: isImage ? "image" : isVideo ? "video" : "file",
      fileName: file.name,
      url: URL.createObjectURL(file),
    });
    if (!title.trim()) setTitle(file.name);
  }

  function save() {
    onSave({
      ...ev,
      ...patch,
      title:
        title.trim() ||
        (ev.kind === "link" ? link.trim() : ev.fileName ?? ev.title),
      url: ev.kind === "link" ? link.trim() : patch.url ?? ev.url,
    });
  }

  return (
    <div className="w-full border border-brand-line p-3">
      <input
        className={inputCls}
        placeholder={t("ev_title_ph")}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {ev.kind === "link" ? (
        <input
          className={`${inputCls} mt-2`}
          placeholder={t("link_ph")}
          value={link}
          onChange={(e) => setLink(e.target.value)}
        />
      ) : ev.kind === "note" ? null : (
        <div className="mt-2 flex items-center gap-2">
          <input ref={fileRef} type="file" className="hidden" onChange={onFile} />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="border border-brand-line px-3 py-2 text-[13px] text-brand-ink transition-colors hover:border-brand-blue-light"
          >
            {t("replace_file")}
          </button>
          <span className="truncate text-xs text-brand-gray">
            {patch.fileName ?? ev.fileName}
          </span>
        </div>
      )}

      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={save}
          className="bg-brand-blue px-3 py-2 text-[13px] font-medium text-white transition-colors hover:bg-brand-blue-light"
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

// 某个作品集 section 的证据:展示已上传卡片(可编辑/删除) + 点开上传
export function EvidenceBlock({
  sectionTitle,
  items,
  onAdd,
  onUpdate,
  onDelete,
}: {
  sectionTitle: string;
  items: EvidenceCard[];
  onAdd: (e: EvidenceCard) => void;
  onUpdate: (e: EvidenceCard) => void;
  onDelete: (id: string) => void;
}) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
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
    const isVideo = file.type.startsWith("video/");
    onAdd({
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      sectionTitle,
      kind: isImage ? "image" : isVideo ? "video" : "file",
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
          {items.map((ev) =>
            editingId === ev.id ? (
              <CardEditor
                key={ev.id}
                ev={ev}
                onSave={(u) => {
                  onUpdate(u);
                  setEditingId(null);
                }}
                onCancel={() => setEditingId(null)}
                onDelete={() => {
                  onDelete(ev.id);
                  setEditingId(null);
                }}
              />
            ) : (
              <CardView
                key={ev.id}
                ev={ev}
                onEdit={() => setEditingId(ev.id)}
                onDelete={() => onDelete(ev.id)}
              />
            ),
          )}
        </div>
      )}

      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1.5 text-[13px] text-brand-blue transition-colors hover:text-brand-blue-light"
        >
          <Plus size={14} strokeWidth={2} />
          {t("upload_evidence")}
        </button>
      ) : (
        <div className="border border-brand-line p-3">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-medium text-brand-ink">
              {t("add_evidence")} · {sectionTitle}
            </span>
            <button
              type="button"
              onClick={reset}
              className="text-brand-gray transition-colors hover:text-brand-ink"
              aria-label="close"
            >
              <X size={15} strokeWidth={1.75} />
            </button>
          </div>

          <input
            className={`${inputCls} mt-2`}
            placeholder={t("ev_title_ph")}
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
              {t("choose_file")}
            </button>
            <span className="text-xs text-brand-gray">{t("or_word")}</span>
            <input
              className={`${inputCls} min-w-[150px] flex-1`}
              placeholder={t("link_ph")}
              value={link}
              onChange={(e) => setLink(e.target.value)}
            />
            <button
              type="button"
              onClick={addLink}
              disabled={!link.trim()}
              className="bg-brand-blue px-3 py-2 text-[13px] font-medium text-white transition-colors hover:bg-brand-blue-light disabled:cursor-not-allowed disabled:opacity-40"
            >
              {t("add_link")}
            </button>
          </div>
          <p className="mt-2 text-xs text-brand-gray">{t("ev_hint")}</p>
        </div>
      )}
    </div>
  );
}
