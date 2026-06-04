import type { EntryType } from "./types";

// 类型标签中文文案
export const ENTRY_TYPE_LABELS: Record<EntryType, string> = {
  idea: "想法",
  progress: "进展",
  iterate: "迭代",
  milestone: "里程碑",
  review: "复盘",
};

// Composer 类型选择器的展示顺序
export const ENTRY_TYPE_ORDER: EntryType[] = [
  "idea",
  "progress",
  "iterate",
  "milestone",
  "review",
];
