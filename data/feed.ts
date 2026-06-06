// Cohort 内部动态(Phase 2 spec 的 Layer A/B/C 前端预览)。
// 红线:仅同一期 cohort 可见、鼓励式反应(非点赞计数)、导师可见、无公开链接/粉丝/排行。
// 真实版需 Phase 2 后端(登录 + RLS + 阿里云 OSS + 内容安全审核)。前端 demo,不持久化。

export type ReactionKind = "useful" | "respect" | "smart_pivot" | "want_more";

export const REACTIONS: { kind: ReactionKind; label: string }[] = [
  { kind: "useful", label: "我会用" },
  { kind: "respect", label: "respect" },
  { kind: "smart_pivot", label: "聪明的转向" },
  { kind: "want_more", label: "想看后续" },
];

export interface FeedMedia {
  type: "image" | "video";
  url: string; // 上传文件的本地预览 URL(object-URL);真实版走阿里云 OSS + 审核
}

export interface FeedPost {
  id: string;
  author: string;
  project: string;
  day: string;
  kind: string; // 进展 / 迭代 / 里程碑 / 复盘
  text: string;
  metrics?: string[];
  media?: FeedMedia; // 上传的图片 / 视频(优先于 cover)
  cover?: string; // 海报式封面文案(无真实图时渲染成品牌封面)
  reactions: Record<ReactionKind, number>;
}

const COLORS = [
  "#0046E0",
  "#4A9EFF",
  "#7C5CFC",
  "#E0568A",
  "#16B8A6",
  "#F59E0B",
  "#22A06B",
  "#6366F1",
  "#EC4899",
  "#0EA5E9",
];

export function authorColor(name: string) {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return COLORS[h % COLORS.length];
}
export function authorInitial(name: string) {
  return (Array.from(name)[0] || "?").toUpperCase();
}
export function shade(hex: string, p: number) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255;
  let g = (n >> 8) & 255;
  let b = n & 255;
  const t = p < 0 ? 0 : 255;
  const a = Math.abs(p);
  r = Math.round((t - r) * a + r);
  g = Math.round((t - g) * a + g);
  b = Math.round((t - b) * a + b);
  return `rgb(${r},${g},${b})`;
}

export const feedPosts: FeedPost[] = [
  {
    id: "f1",
    author: "Yeyang",
    project: "burbur",
    day: "Day 7",
    kind: "复盘",
    text: "一周录了 20 次 meeting,3 个朋友的小团队也在用。最大的收获:闭环的价值在 output 能驱动下一步,不在录入本身。下一步想让它自动从对话里抽出「下一步」。",
    metrics: ["20 次 meeting", "3 个团队试用"],
    cover: "闭环跑通的第 7 天",
    reactions: { useful: 4, respect: 5, smart_pivot: 3, want_more: 6 },
  },
  {
    id: "f2",
    author: "林子睿",
    project: "翻篇",
    day: "Day 5",
    kind: "迭代",
    text: "把首页从「功能列表」改成「一句话讲清楚翻篇是什么」,转化肉眼可见地好了。原来文案比多加功能重要。",
    cover: "改一句文案,转化翻倍",
    reactions: { useful: 3, respect: 2, smart_pivot: 4, want_more: 2 },
  },
  {
    id: "f3",
    author: "Olivia",
    project: "ClassLoop",
    day: "Day 4",
    kind: "进展",
    text: "今天第一次让真实同学用 ClassLoop 排课,我以为简单的步骤他们全卡住了。回去把引导重做一遍——别相信自己觉得「显然」的地方。",
    cover: "第一次真实用户测试",
    reactions: { useful: 5, respect: 3, smart_pivot: 2, want_more: 4 },
  },
  {
    id: "f4",
    author: "陈一帆",
    project: "跑腿铃",
    day: "Day 3",
    kind: "里程碑",
    text: "MVP 上线,接到第一单!虽然是室友下的,但下单→接单→送达整条流程真的跑通了。明天去隔壁宿舍楼推。",
    metrics: ["第 1 单"],
    cover: "跑通第一单",
    reactions: { useful: 2, respect: 6, smart_pivot: 1, want_more: 3 },
  },
  {
    id: "f5",
    author: "Nina",
    project: "FitDaily",
    day: "Day 2",
    kind: "进展",
    text: "访谈了 4 个想健身但坚持不下来的同学,共同点:不是不会练,是没人一起、没反馈。也许产品核心不是计划,是「陪伴感」。",
    reactions: { useful: 4, respect: 2, smart_pivot: 5, want_more: 3 },
  },
];
