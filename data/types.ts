// 数据模型 — 为 Phase 2 接入 Supabase / 阿里云预留结构

export type EntryType = "idea" | "progress" | "iterate" | "milestone" | "review";

export interface Student {
  id: string;
  name: string; // Yeyang
  age: number;
  program: string; // Flagship Camp
}

export interface LogEntry {
  id: string;
  studentId: string;
  projectId?: string | null;
  day: string; // 展示用,如 "Day 3" / "今天"
  week?: number; // 8 周 cohort 用;本版不填
  createdAt: string; // ISO 字符串
  type: EntryType;
  text: string;
  metrics?: string[];
  media?: { type: "image" | "video"; url: string }; // 时间线条目可带图/视频
}

export interface Project {
  id: string;
  studentId: string;
  name: string; // 翻篇
  tagline: string;
  problem: string;
  targetUser: string; // 新增(v3)
  goal: string; // 新增(v3)
  motivation: string; // 新增(v3)
  validation: string;
  solution: string;
  mvp: string;
  businessModel: string;
  outcomes: string[];
  learnings: string;
}

// 成长报告:能力证据(不打分、不评级)。本版静态。
export type CapabilityStatus = "shown" | "developing";

export interface Capability {
  dimension: string;
  status: CapabilityStatus;
  evidence: string;
  source: string;
}

// 作品集 7-section(v3)
export interface PortfolioSection {
  title: string; // 英文规范名,如 "User Discovery"
  subtitle: string; // 中文,如 "用户发现"
  body: string;
}

// 家长周报
export interface DigestContent {
  subject: string;
  greeting: string;
  intro: string;
  bullets: string[];
  oneLiner: string;
  eduPerspective: string;
  footer: string;
}

// ── 结构化捕捉(v3 产品差异化)— 访谈 / 迭代 / 反馈 ──────────────

export interface InterviewLog {
  id: string;
  createdAt: string;
  intervieweeType: string; // 访谈对象
  acquainted: boolean; // 是否认识(防样本偏差)
  goal: string; // 访谈目标
  keyQuotes: string; // 金句(用户原话)
  painPoints: string; // 痛点
  surprises: string; // 意外发现
}

export interface IterationEvent {
  id: string;
  createdAt: string;
  version: string; // 版本名
  whatChanged: string; // 改了什么
  whyChanged: string; // 为什么(来自哪条反馈)
  result: string; // 结果
  nextQuestion: string; // 下一个问题
}

export type FeedbackSource = "用户" | "导师" | "AI" | "自我";

export interface FeedbackItem {
  id: string;
  createdAt: string;
  source: FeedbackSource;
  content: string; // 反馈内容
  response: string; // 回应
  causedIteration: boolean; // 是否产生迭代
}

// ── 证据(Evidence)— 可上传到作品集各 section 的多媒体证据 ──────
export type EvidenceKind = "image" | "video" | "file" | "link" | "note";

export interface EvidenceCard {
  id: string;
  createdAt: string;
  sectionTitle: string; // 关联的作品集 section(英文规范名)
  kind: EvidenceKind;
  title: string;
  fileName?: string;
  url?: string; // 链接地址 或 上传文件的本地预览 URL(本版不持久化)
}
