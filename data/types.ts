// 数据模型 — 对应 Supabase 表结构(snake_case ↔ 这里的 camelCase 由 lib/repo.ts 映射)

export type EntryType = "idea" | "progress" | "iterate" | "milestone" | "review";

export interface Student {
  id: string; // = auth.users.id
  name: string; // 林子睿
  age: number; // 15
  program: string; // Flagship Camp
  isAdmin: boolean;
}

export interface LogEntry {
  id: string;
  studentId: string;
  projectId?: string | null;
  day: string; // 展示用,如 "Day 3" / "今天"
  createdAt: string; // ISO 字符串
  type: EntryType;
  text: string;
  metrics: string[]; // 如 ["首笔付费交易 ¥45", "首位付费用户"]
}

export interface Project {
  id: string;
  studentId: string;
  name: string; // 翻篇
  tagline: string;
  problem: string;
  validation: string;
  solution: string;
  mvp: string;
  businessModel: string;
  outcomes: string[];
  learnings: string;
}

// 成长报告:能力证据(不打分、不评级)。本版为静态占位,Phase 2 由 AI 生成 + 导师复核。
export type CapabilityStatus = "shown" | "developing";

export interface Capability {
  dimension: string; // 用户思维
  status: CapabilityStatus; // 已展现 / 发展中
  evidence: string;
  source: string; // 出处,如 "Day 2"
}
