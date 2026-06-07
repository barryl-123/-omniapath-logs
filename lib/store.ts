import { useSyncExternalStore } from "react";
import { seedEntries } from "@/data/seed";
import { feedPosts as seedFeedPosts, type FeedPost } from "@/data/feed";
import type { LogEntry, EvidenceCard } from "@/data/types";

// 跨路由共享 store(单例 + useSyncExternalStore)。
// 一处发布 → 三处同步:时间线 entry + 作品集 evidence + cohort 动态 post。
// 路由切换不丢(模块常驻);刷新会重置(前端原型,真实持久化等 Phase 2 后端)。

type State = {
  entries: LogEntry[];
  evidence: EvidenceCard[];
  feedPosts: FeedPost[];
};

let state: State = {
  entries: seedEntries,
  evidence: [],
  feedPosts: seedFeedPosts,
};

const listeners = new Set<() => void>();
function emit() {
  listeners.forEach((l) => l());
}
function set(patch: Partial<State>) {
  state = { ...state, ...patch };
  emit();
}
function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}
const snap = () => state;

export function useStore(): State {
  return useSyncExternalStore(subscribe, snap, snap);
}

// entry 类型 → 默认作品集 section / 动态类型标签
const TYPE_SECTION: Record<string, string> = {
  idea: "Project Overview",
  progress: "Build & Iteration",
  iterate: "Build & Iteration",
  milestone: "Build & Iteration",
  review: "Reflection & Growth",
};
const TYPE_KIND: Record<string, string> = {
  idea: "想法",
  progress: "进展",
  iterate: "迭代",
  milestone: "里程碑",
  review: "复盘",
};

export const store = {
  addEntry(e: LogEntry) {
    set({ entries: [e, ...state.entries] });
  },
  updateEntry(u: LogEntry) {
    set({ entries: state.entries.map((x) => (x.id === u.id ? u : x)) });
  },
  deleteEntry(id: string) {
    set({ entries: state.entries.filter((x) => x.id !== id) });
  },
  addEvidence(ev: EvidenceCard) {
    set({ evidence: [ev, ...state.evidence] });
  },
  updateEvidence(u: EvidenceCard) {
    set({ evidence: state.evidence.map((x) => (x.id === u.id ? u : x)) });
  },
  deleteEvidence(id: string) {
    set({ evidence: state.evidence.filter((x) => x.id !== id) });
  },
  addFeedPost(p: FeedPost) {
    set({ feedPosts: [p, ...state.feedPosts] });
  },

  // 一处发布,三处同步(主要给 /feed 用;/app 的 Composer 走更细的 onAdd/onAddEvidence/onPublishFeed)
  publish(opts: {
    text: string;
    type?: LogEntry["type"];
    sectionTitle?: string;
    media?: { kind: "image" | "video"; url: string; name?: string } | null;
    toFeed?: boolean;
    author?: string;
    project?: string;
  }) {
    const type = opts.type ?? "progress";
    const text = opts.text.trim();
    const media = opts.media ?? null;
    const now = new Date().toISOString();
    const id = crypto.randomUUID();

    const entry: LogEntry = {
      id,
      studentId: "s1",
      day: "今天",
      createdAt: now,
      type,
      text: text || (media ? (media.name ?? "") : ""),
      media: media ? { type: media.kind, url: media.url } : undefined,
    };
    const ev: EvidenceCard = {
      id: crypto.randomUUID(),
      createdAt: now,
      sectionTitle:
        opts.sectionTitle ?? TYPE_SECTION[type] ?? "Build & Iteration",
      kind: media ? media.kind : "note",
      title: text || (media ? (media.name ?? "") : ""),
      fileName: media?.name,
      url: media?.url,
    };

    const patch: Partial<State> = {
      entries: [entry, ...state.entries],
      evidence: [ev, ...state.evidence],
    };
    if (opts.toFeed !== false) {
      patch.feedPosts = [
        {
          id: `me-${id}`,
          author: opts.author ?? "你",
          project: opts.project ?? "我的项目",
          day: "今天",
          kind: TYPE_KIND[type] ?? "进展",
          text,
          media: media ? { type: media.kind, url: media.url } : undefined,
          reactions: { useful: 0, respect: 0, smart_pivot: 0, want_more: 0 },
        },
        ...state.feedPosts,
      ];
    }
    set(patch);
    return entry;
  },
};
