import type {
  Project,
  LogEntry,
  InterviewLog,
  IterationEvent,
  FeedbackItem,
} from "@/data/types";

// Founder Journey 的 13 个里程碑(对应 founder_journey_addon spec 的 0–12)。
// 轻量版:从现有录入数据推断每步是否「有证据」,算出完成度。
// 以后接全量 Journey 视图时复用这套 key + 判定。

export interface JourneyInput {
  project: Project;
  entries: LogEntry[];
  interviews: InterviewLog[];
  iterations: IterationEvent[];
  feedbacks: FeedbackItem[];
}

export interface Milestone {
  key: string;
  done: boolean;
}

export const MILESTONE_KEYS = [
  "join",
  "team",
  "problem",
  "customer",
  "validation",
  "bmc",
  "mvp",
  "testing",
  "iteration",
  "branding",
  "growth",
  "pitch",
  "reflection",
] as const;

export function computeMilestones(input: JourneyInput): Milestone[] {
  const { project, entries, interviews, iterations, feedbacks } = input;
  const has = (s?: string) => !!(s && s.trim());
  const hasType = (type: string) => entries.some((e) => e.type === type);
  const mentions = (...kws: string[]) =>
    entries.some((e) => kws.some((k) => e.text.toLowerCase().includes(k.toLowerCase())));

  return [
    { key: "join", done: true }, // 加入即完成
    { key: "team", done: mentions("团队", "team", "合伙") },
    { key: "problem", done: has(project.problem) || hasType("idea") },
    { key: "customer", done: interviews.length > 0 },
    { key: "validation", done: has(project.validation) },
    { key: "bmc", done: has(project.businessModel) },
    { key: "mvp", done: has(project.mvp) || mentions("MVP", "最小版") },
    { key: "testing", done: feedbacks.length > 0 },
    { key: "iteration", done: iterations.length > 0 || hasType("iterate") },
    { key: "branding", done: mentions("品牌", "logo", "brand", "海报") },
    { key: "growth", done: mentions("增长", "获客", "growth", "投放", "传播") },
    { key: "pitch", done: mentions("pitch", "路演", "deck", "演讲") },
    { key: "reflection", done: hasType("review") },
  ];
}
