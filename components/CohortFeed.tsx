"use client";

import { useState, useRef, type ChangeEvent } from "react";
import { Users, Eye, Send, ImagePlus, X } from "lucide-react";
import {
  feedPosts,
  REACTIONS,
  authorColor,
  authorInitial,
  shade,
  type FeedPost,
  type FeedMedia,
  type ReactionKind,
} from "@/data/feed";
import { Reveal } from "./Reveal";

// Cohort 内部动态(Layer A/B/C 前端预览)。红线:cohort 内可见 / 鼓励反应非点赞 /
// 导师可见 / 无公开链接·粉丝·排行。真实版需 Phase 2 后端 + 内容安全审核。前端 demo,不持久化。
export function CohortFeed() {
  const [posts, setPosts] = useState<FeedPost[]>(feedPosts);
  const [mine, setMine] = useState<Record<string, Set<ReactionKind>>>({});
  const [draft, setDraft] = useState("");
  const [media, setMedia] = useState<FeedMedia | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const idRef = useRef(0);

  function react(postId: string, kind: ReactionKind) {
    setMine((prev) => {
      const cur = new Set(prev[postId] ?? []);
      if (cur.has(kind)) cur.delete(kind);
      else cur.add(kind);
      return { ...prev, [postId]: cur };
    });
  }
  function countOf(post: FeedPost, kind: ReactionKind) {
    return post.reactions[kind] + (mine[post.id]?.has(kind) ? 1 : 0);
  }
  function pickMedia(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setMedia({
      type: f.type.startsWith("video/") ? "video" : "image",
      url: URL.createObjectURL(f),
    });
    e.target.value = "";
  }
  function publish() {
    const text = draft.trim();
    if (!text && !media) return;
    idRef.current += 1;
    setPosts((p) => [
      {
        id: `me-${idRef.current}`,
        author: "你",
        project: "我的项目",
        day: "今天",
        kind: "进展",
        text,
        media: media ?? undefined,
        reactions: { useful: 0, respect: 0, smart_pivot: 0, want_more: 0 },
      },
      ...p,
    ]);
    setDraft("");
    setMedia(null);
  }

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-xl px-4 py-8">
        <h1 className="text-xl font-bold text-brand-ink">动态 · Cohort 内部</h1>

        {/* 红线横幅 */}
        <div className="mt-3 flex items-start gap-2.5 rounded-lg border border-brand-line bg-brand-tint/50 p-3.5">
          <Users
            size={16}
            strokeWidth={2}
            className="mt-0.5 flex-none text-brand-blue"
          />
          <p className="text-[12px] leading-relaxed text-brand-gray">
            <span className="font-medium text-brand-ink">被监督的同伴流</span>
            ——仅同一期 cohort、审核通过、本人选择分享的内容可见;导师全程可见、可下架。
            <span className="font-medium text-brand-ink">
              {" "}
              无公开链接 / 无粉丝 / 无点赞排行
            </span>
            。反应是给作者的鼓励信号,不是人气分。(Phase 2 预览 · 真实版需登录 +
            审核 + 阿里云 OSS)
          </p>
        </div>

        {/* 发布器 */}
        <div className="mt-4 rounded-lg border border-brand-line bg-white p-4">
          <div className="flex items-start gap-2.5">
            <Avatar name="你" size={36} />
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={2}
              placeholder="发一条 build 动态到本期 cohort……"
              className="min-h-0 flex-1 resize-none border-0 bg-transparent p-0 pt-1.5 text-[15px] leading-relaxed text-brand-ink placeholder:text-brand-gray focus:outline-none"
            />
          </div>

          {media && (
            <div className="relative mt-3 overflow-hidden rounded-md border border-brand-line">
              {media.type === "video" ? (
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
                className="absolute right-2 top-2 rounded-full bg-black/55 p-1 text-white transition-colors hover:bg-black/75"
              >
                <X size={14} strokeWidth={2} />
              </button>
            </div>
          )}

          <div className="mt-2 flex items-center justify-between gap-2">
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
              className="inline-flex items-center gap-1.5 rounded-md border border-brand-line px-2.5 py-1.5 text-sm text-brand-gray transition-colors hover:border-brand-blue-light hover:text-brand-ink"
            >
              <ImagePlus size={15} strokeWidth={1.75} />
              图片 / 视频
            </button>
            <div className="flex items-center gap-3">
              <span className="hidden items-center gap-1 text-xs text-brand-gray sm:inline-flex">
                <Eye size={13} strokeWidth={1.75} />
                仅本期 cohort · 导师可见
              </span>
              <button
                type="button"
                onClick={publish}
                disabled={!draft.trim() && !media}
                className="tap inline-flex items-center gap-1.5 rounded-md bg-brand-blue px-3.5 py-1.5 text-sm font-medium text-white transition-colors hover:bg-brand-blue-light disabled:cursor-not-allowed disabled:opacity-40"
              >
                发布
                <Send size={14} strokeWidth={2} />
              </button>
            </div>
          </div>
          <p className="mt-2 text-[11px] text-brand-gray">
            图片 / 视频:真实版会先过内容安全审核才进 feed(Phase 2)。原型不持久化。
          </p>
        </div>

        {/* 信息流 */}
        <div className="mt-5 space-y-5">
          {posts.map((post, i) => (
            <Reveal key={post.id} delay={Math.min(i, 6) * 60}>
              <PostCard
                post={post}
                mine={mine[post.id]}
                countOf={countOf}
                onReact={react}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}

function Avatar({ name, size = 40 }: { name: string; size?: number }) {
  const base = authorColor(name);
  return (
    <div
      className="flex flex-none items-center justify-center rounded-full font-bold text-white"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.4,
        backgroundImage: `radial-gradient(circle at 30% 27%, ${shade(base, 0.5)}, ${base} 55%, ${shade(base, -0.3)})`,
        boxShadow:
          "inset -2px -3px 6px rgba(0,0,0,.25), inset 2px 2px 5px rgba(255,255,255,.3)",
      }}
    >
      {authorInitial(name)}
    </div>
  );
}

function PostCard({
  post,
  mine,
  countOf,
  onReact,
}: {
  post: FeedPost;
  mine?: Set<ReactionKind>;
  countOf: (p: FeedPost, k: ReactionKind) => number;
  onReact: (postId: string, k: ReactionKind) => void;
}) {
  const base = authorColor(post.author);
  return (
    <article className="overflow-hidden rounded-lg border border-brand-line bg-white">
      {/* 头部 */}
      <div className="flex items-center gap-2.5 px-4 py-3">
        <Avatar name={post.author} size={38} />
        <div className="min-w-0">
          <p className="text-sm font-semibold text-brand-ink">{post.author}</p>
          <p className="truncate text-xs text-brand-gray">
            {post.project} · {post.day} · {post.kind}
          </p>
        </div>
        <span className="ml-auto inline-flex flex-none items-center gap-1 rounded-full bg-brand-tint px-2 py-0.5 text-[10px] font-medium text-brand-blue">
          <Eye size={11} strokeWidth={2} />
          导师可见
        </span>
      </div>

      {/* 媒体:上传的图片 / 视频 优先,否则海报封面 */}
      {post.media ? (
        post.media.type === "video" ? (
          <video
            src={post.media.url}
            controls
            className="aspect-[16/10] w-full bg-black object-cover"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.media.url}
            alt=""
            className="aspect-[16/10] w-full object-cover"
          />
        )
      ) : post.cover ? (
        <div
          className="flex aspect-[16/10] items-center justify-center p-6"
          style={{
            backgroundImage: `radial-gradient(circle at 30% 22%, ${shade(base, 0.32)}, ${base} 68%, ${shade(base, -0.26)} 100%)`,
          }}
        >
          <p className="text-center text-2xl font-bold leading-snug text-white">
            {post.cover}
          </p>
        </div>
      ) : null}

      {/* 正文 */}
      {(post.text || (post.metrics && post.metrics.length > 0)) && (
        <div className="px-4 pb-2 pt-3">
          {post.text && (
            <p className="text-[15px] leading-relaxed text-brand-ink">
              {post.text}
            </p>
          )}
          {post.metrics && post.metrics.length > 0 && (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {post.metrics.map((m) => (
                <span
                  key={m}
                  className="rounded-[4px] bg-brand-tint px-2 py-0.5 text-[11px] font-medium text-brand-blue"
                >
                  {m}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 鼓励反应(非点赞计数) */}
      <div className="flex flex-wrap gap-2 px-4 pb-3 pt-1">
        {REACTIONS.map((r) => {
          const on = mine?.has(r.kind);
          const c = countOf(post, r.kind);
          return (
            <button
              key={r.kind}
              type="button"
              onClick={() => onReact(post.id, r.kind)}
              className={`tap inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[12px] font-medium transition-colors ${
                on
                  ? "border-brand-blue bg-brand-tint text-brand-blue"
                  : "border-brand-line text-brand-gray hover:border-brand-blue-light hover:text-brand-ink"
              }`}
            >
              {r.label}
              {c > 0 && <span className="tabular-nums">{c}</span>}
            </button>
          );
        })}
      </div>
    </article>
  );
}
