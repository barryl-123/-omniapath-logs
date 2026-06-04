// 数据模型 — 为 Phase 2 接入 Supabase 预留结构(studentId / createdAt 等)

export type EntryType = "idea" | "progress" | "iterate" | "milestone" | "review";

export interface Student {
  id: string;
  name: string; // 林子睿
  age: number; // 15
  program: string; // Flagship Camp
}

export interface LogEntry {
  id: string;
  studentId: string;
  day: string; // 展示用,如 "Day 3" / "今天"
  createdAt: string; // ISO 字符串
  type: EntryType;
  text: string;
  metrics?: string[]; // 如 ["首笔付费交易 ¥45", "首位付费用户"]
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

// 成长报告:能力证据(不打分、不评级)
export type CapabilityStatus = "shown" | "developing";

export interface Capability {
  dimension: string; // 用户思维
  status: CapabilityStatus; // 已展现 / 发展中
  evidence: string;
  source: string; // 出处,如 "Day 2"
}
