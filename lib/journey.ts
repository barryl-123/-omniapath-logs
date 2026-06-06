import type {
  Project,
  LogEntry,
  InterviewLog,
  IterationEvent,
  FeedbackItem,
} from "@/data/types";

// Founder Journey 的里程碑(对应 founder_journey_addon spec)。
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
  "paying", // ⭐ 首位付费用户(品牌「路」的终点关)
  "pitch",
  "reflection",
] as const;

// 里程碑展示名(中/英)。学生内容不在此翻译,这里是关卡名。
export const MILESTONE_LABELS: Record<string, { zh: string; en: string }> = {
  join: { zh: "加入 Camp", en: "Joined" },
  team: { zh: "组队", en: "Team" },
  problem: { zh: "锁定问题", en: "Problem" },
  customer: { zh: "首次用户访谈", en: "First interview" },
  validation: { zh: "验证需求", en: "Validation" },
  bmc: { zh: "商业模式", en: "Business model" },
  mvp: { zh: "首个 MVP", en: "First MVP" },
  testing: { zh: "拿到反馈", en: "First feedback" },
  iteration: { zh: "被拒后迭代", en: "Iterate on feedback" },
  branding: { zh: "品牌", en: "Branding" },
  growth: { zh: "增长获客", en: "Growth" },
  paying: { zh: "首位付费用户", en: "First paying user" },
  pitch: { zh: "路演 Pitch", en: "Pitch" },
  reflection: { zh: "复盘成长", en: "Reflection" },
};

export function computeMilestones(input: JourneyInput): Milestone[] {
  const { project, entries, interviews, iterations, feedbacks } = input;
  const has = (s?: string) => !!(s && s.trim());
  const hasType = (type: string) => entries.some((e) => e.type === type);
  const mentions = (...kws: string[]) =>
    entries.some((e) =>
      kws.some((k) => e.text.toLowerCase().includes(k.toLowerCase())),
    );
  const metricMentions = (re: RegExp) =>
    entries.some((e) => (e.metrics || []).some((m) => re.test(m)));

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
    {
      key: "growth",
      done: mentions("增长", "获客", "growth", "投放", "传播"),
    },
    {
      key: "paying",
      done:
        mentions("付费", "成交", "付款", "paid", "下单", "客户付") ||
        metricMentions(/¥|元|付费|成交|付款/),
    },
    { key: "pitch", done: mentions("pitch", "路演", "deck", "演讲") },
    { key: "reflection", done: hasType("review") },
  ];
}

// 连续记录:从录入里解析 "Day N",算出本期(默认 9 天)打卡情况。
export function loggedDays(
  entries: LogEntry[],
  campDays = 9,
): { set: Set<number>; logged: number; longest: number } {
  const set = new Set<number>();
  for (const e of entries) {
    const m = e.day.match(/\d+/);
    if (m) {
      const d = parseInt(m[0], 10);
      if (d >= 1 && d <= campDays) set.add(d);
    }
  }
  let longest = 0;
  let run = 0;
  for (let d = 1; d <= campDays; d++) {
    if (set.has(d)) {
      run += 1;
      longest = Math.max(longest, run);
    } else {
      run = 0;
    }
  }
  return { set, logged: set.size, longest };
}
