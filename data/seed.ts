import type {
  Student,
  LogEntry,
  Project,
  Capability,
  PortfolioSection,
  DigestContent,
  InterviewLog,
  IterationEvent,
  FeedbackItem,
} from "./types";

// 无登录纯前端预览,单学生 Yeyang。项目 = burbur(闭环工作流)。
// 内容为基于简述补的草稿,Yeyang 可直接改。

export const student: Student = {
  id: "s1",
  name: "Yeyang",
  age: 15,
  program: "Flagship Camp",
};

export const project: Project = {
  id: "p1",
  studentId: "s1",
  name: "burbur",
  tagline: "闭环工作流 · 客户信息和每一次 meeting 对话都存得下、找得到、还能驱动下一步。",
  problem:
    "客户信息和 meeting 对话散落在微信、笔记、脑子里;过几天就找不到,跟进全靠记忆。",
  targetUser: "需要持续跟进客户的小团队 / 创业者。",
  goal: "让每天的沟通沉淀成可检索的资产,并自动驱动下一步动作。",
  motivation:
    "看到团队每天开很多会、聊很多客户,但信息留不下来,第二次跟进像从零开始。",
  validation:
    "和 5 个小团队聊,一致痛点是「信息散」;有人愿意为「能搜到上次聊了啥 + 到点提醒」付费。",
  solution:
    "一个闭环:每天录入客户信息与 meeting 对话(input)→ 系统整理成可检索记录与待办(output)→ 待办与洞察回喂第二天的 input。",
  mvp: "一个表单 + 数据库做录入和检索,先跑通 input→output→input 一圈。",
  businessModel: "按团队订阅;先免费让小团队用起来,验证留存。",
  outcomes: [
    "跑通 input→output→input 闭环",
    "录入 20 次 meeting",
    "3 个团队试用",
  ],
  learnings:
    "闭环的关键不是录入,是 output 能不能真的驱动下一次 input;否则就是又一个记事本。",
};

export const seedEntries: LogEntry[] = [
  {
    id: "e7",
    studentId: "s1",
    day: "Day 7",
    createdAt: "2026-07-22T12:00:00.000Z",
    type: "review",
    text: "一周录了 20 次 meeting,3 个朋友的小团队也在用。最大的收获:闭环的价值在 output 能驱动下一步,不在录入本身。下一步想让它自动从对话里抽出「下一步」。",
    metrics: ["20 次 meeting", "3 个团队试用"],
  },
  {
    id: "e5",
    studentId: "s1",
    day: "Day 5",
    createdAt: "2026-07-20T12:00:00.000Z",
    type: "milestone",
    text: "闭环跑通了:昨天录的 meeting,今天早上自动变成待办提醒我跟进。第一次感觉信息没白存。",
    metrics: ["input→output→input 跑通"],
  },
  {
    id: "e3b",
    studentId: "s1",
    day: "Day 3",
    createdAt: "2026-07-18T10:00:00.000Z",
    type: "iterate",
    text: "第一次用就发现:录进去之后没人会回头看。改成每天早上自动把「昨天的下一步」推给我——让 output 回喂 input。",
  },
  {
    id: "e3a",
    studentId: "s1",
    day: "Day 3",
    createdAt: "2026-07-18T02:00:00.000Z",
    type: "progress",
    text: "先不做复杂的。今天用一个表单 + 表格做了最小版:每次 meeting 后填客户、聊了啥、下一步。第一条记录进去了。",
    metrics: ["MVP 上线"],
  },
  {
    id: "e2",
    studentId: "s1",
    day: "Day 2",
    createdAt: "2026-07-17T10:00:00.000Z",
    type: "progress",
    text: "访谈了 5 个小团队。大家都说「信息散在各处」最头疼。一个人提醒我:光存下来没用,得能在下次跟进时主动提醒我。这点我没想到。",
  },
  {
    id: "e1",
    studentId: "s1",
    day: "Day 1",
    createdAt: "2026-07-16T10:00:00.000Z",
    type: "idea",
    text: "注意到团队每天开会、聊客户,但信息留不下来——第二次跟进像重新认识。想做一个把对话都存下来、还能找到、还能提醒我的工具。",
  },
];

export const capabilities: Capability[] = [
  {
    dimension: "用户思维",
    status: "shown",
    evidence: "动手前先访谈 5 个团队,把「光存没用、要主动提醒」写进设计。",
    source: "Day 2",
  },
  {
    dimension: "执行力",
    status: "shown",
    evidence: "想法第二天即落地最小版,一周跑通整条闭环。",
    source: "Day 3",
  },
  {
    dimension: "抗挫与迭代",
    status: "shown",
    evidence: "发现「录了没人看」后,改成 output 自动回喂 input。",
    source: "Day 3",
  },
  {
    dimension: "复盘能力",
    status: "shown",
    evidence: "主动总结出「闭环价值在 output 驱动,不在录入」。",
    source: "Day 7",
  },
  {
    dimension: "商业判断",
    status: "developing",
    evidence: "已意识到留存靠 output 价值;订阅 / 定价仍在早期。",
    source: "Day 7",
  },
];

export const portfolioSections: PortfolioSection[] = [
  {
    title: "About the Builder",
    subtitle: "关于创造者",
    body: "Yeyang,Flagship Camp。动机:看到团队每天的沟通留不下来,想做个把信息变成行动的闭环工具。",
  },
  {
    title: "Project Overview",
    subtitle: "项目概览",
    body: "burbur——闭环工作流。问题:客户信息和 meeting 对话散落、找不到。目标用户:需要持续跟进客户的小团队。",
  },
  {
    title: "User Discovery",
    subtitle: "用户发现",
    body: "访谈 5 个小团队,一致痛点是「信息散」。关键洞察:光存下来没用,output 必须主动驱动下一次跟进。",
  },
  {
    title: "Build & Iteration",
    subtitle: "构建与迭代",
    body: "Day 3 用表单 + 表格零成本上线最小版;发现「录了没人看」后,加了每天自动把待办回喂给 input。",
  },
  {
    title: "Feedback",
    subtitle: "反馈",
    body: "试用团队:「录进去就忘了」→ 回应:做了每日自动提醒(output → input)。",
  },
  {
    title: "Decisions & Pivots",
    subtitle: "决策与转向",
    body: "不做复杂功能,先跑通一圈闭环;从「被动存储」转向「主动驱动下一步」。",
  },
  {
    title: "Reflection & Growth",
    subtitle: "反思与成长",
    body: "学到闭环的价值在 output 驱动 input。下一步:让 AI 自动总结 meeting 对话、抽出待办。",
  },
];

export const digest: DigestContent = {
  subject: "burbur · 第 1 周成长周报 — Yeyang",
  greeting: "Yeyang 家长,您好:",
  intro:
    "本周 Yeyang 启动了项目「burbur」——一个把客户信息和 meeting 对话都存下来、还能自动驱动下一步的闭环工具。",
  bullets: [
    "没有一上来就写复杂功能,而是先访谈 5 个团队确认痛点。",
    "发现「录了没人看」后,两天内改成 output 自动回喂 input。",
    "本周跑通了 input→output→input 闭环,3 个团队开始试用。",
  ],
  oneLiner: "学会了「先验证再造,闭环要让 output 驱动下一步」。",
  eduPerspective:
    "比起功能多少,更值得记住的是 Yeyang 抓住了闭环的本质——信息不是存下来就有用,而要能驱动行动。这种抓本质的习惯,会一直陪着 ta。",
  footer: "本周报由 OMNIAPATH 基于 Yeyang 的真实记录自动生成 · 人工复核后发送",
};

// ── 结构化捕捉种子(访谈 / 迭代 / 反馈)──────────────────────────

export const seedInterviews: InterviewLog[] = [
  {
    id: "iv1",
    createdAt: "2026-07-17T10:30:00.000Z",
    intervieweeType: "3 人创业团队的 founder",
    acquainted: true,
    goal: "验证「客户信息和会议对话留不下来」是不是真痛点",
    keyQuotes: "“每次跟进都得翻聊天记录,翻不到就只能装作记得。”",
    painPoints: "信息散在微信 / 笔记 / 脑子里,跟进靠记忆。",
    surprises: "他们不缺记录工具,缺的是「到点提醒我该干嘛」。",
  },
  {
    id: "iv2",
    createdAt: "2026-07-17T14:00:00.000Z",
    intervieweeType: "做 To B 销售的朋友",
    acquainted: false,
    goal: "了解销售怎么管客户跟进",
    keyQuotes: "“CRM 太重,我懒得填;最后还是用备忘录。”",
    painPoints: "现有工具太重、录入麻烦。",
    surprises: "录入摩擦比功能多少更决定用不用。",
  },
];

export const seedIterations: IterationEvent[] = [
  {
    id: "it1",
    createdAt: "2026-07-18T11:00:00.000Z",
    version: "闭环 v1",
    whatChanged: "从「只录入存储」改成「每天早上自动把昨天的下一步推给我」。",
    whyChanged: "来自试用反馈:「录进去就忘了,没人回头看」。",
    result: "信息第一次真的驱动了行动,跟进没漏。",
    nextQuestion: "能不能让 AI 自动从对话里抽出「下一步」,省掉手填?",
  },
];

export const seedFeedbacks: FeedbackItem[] = [
  {
    id: "fb1",
    createdAt: "2026-07-18T09:00:00.000Z",
    source: "用户",
    content: "第一个试用的人:「录进去就忘了」。",
    response: "加了每日自动提醒,把 output 回喂 input。",
    causedIteration: true,
  },
  {
    id: "fb2",
    createdAt: "2026-07-19T09:00:00.000Z",
    source: "自我",
    content: "复盘:如果一开始就做 AI 全自动,可能跑不通最核心的闭环。",
    response: "先用最笨的方式跑通一圈,再考虑自动化。",
    causedIteration: false,
  },
];
