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

// 本版:无登录纯前端预览,单学生 Yeyang。
// 内容为示例占位(项目「翻篇」),之后可替换为 Yeyang 的真实项目。

export const student: Student = {
  id: "s1",
  name: "Yeyang",
  age: 15,
  program: "Flagship Camp",
};

export const project: Project = {
  id: "p1",
  studentId: "s1",
  name: "翻篇",
  tagline: "校园二手教材流转 · 让旧教材流动起来,而不是被扔掉。",
  problem: "每学期末大量教材被丢弃;新书价格高;缺少可信转手渠道。",
  targetUser: "本校学生。",
  goal: "让旧教材在同学之间流动起来。",
  motivation: "看到每学期末宿舍楼下堆着被扔的教材,想做点改变。",
  validation: "12 次访谈,8/12 愿意买二手——前提是能看到书况。",
  solution: "基于微信的轻量挂单:卖家提供书况照片与分档价格,买家在群里对接。",
  mvp: "微信群 + 在线表格,零开发成本上线。",
  businessModel: "早期不抽成,先做交易量;后续对高价值教材收小额撮合费。",
  outcomes: ["8 笔成交", "¥320 GMV", "6 名复购用户", "首位付费用户已达成"],
  learnings:
    "先验证需求再做产品;用户会教你想不到的约束(书况);一次拒绝是一次定价数据。",
};

export const seedEntries: LogEntry[] = [
  {
    id: "e7",
    studentId: "s1",
    day: "Day 7",
    createdAt: "2026-07-22T12:00:00.000Z",
    type: "review",
    text: "7 天,8 笔成交,总流水 ¥320,6 个人重复用过。最大的收获不是钱,是我发现“先问再做”真的有用——如果第一天就去写小程序,我现在还在改 bug。下一步想试试在另一栋宿舍楼复制。",
    metrics: ["8 笔成交", "¥320 GMV", "6 名复购"],
  },
  {
    id: "e5",
    studentId: "s1",
    day: "Day 5",
    createdAt: "2026-07-20T12:00:00.000Z",
    type: "milestone",
    text: "第一笔成交了。一本九成新的数学必修,¥45。买卖双方都在群里确认了。这是「翻篇」的第一个付费用户。",
    metrics: ["首笔付费交易 ¥45", "首位付费用户"],
  },
  {
    id: "e3b",
    studentId: "s1",
    day: "Day 3",
    createdAt: "2026-07-18T10:00:00.000Z",
    type: "iterate",
    text: "第一个想买的人最后没买,说和网上新书比没便宜多少。挺打击的。复盘了一下:我之前定价是卖家随便填,没有参考。我改成按书况分三档定价(九成新 / 七成新 / 五成新),给卖家一个参考区间。",
  },
  {
    id: "e3a",
    studentId: "s1",
    day: "Day 3",
    createdAt: "2026-07-18T02:00:00.000Z",
    type: "progress",
    text: "先不写小程序了,太重。今天用微信群 + 在线表格做了最小版本:卖书的人填书名、价格、拍三张照片,买书的人在群里接。第一条挂单已经发出去了。",
    metrics: ["MVP 上线", "首条挂单"],
  },
  {
    id: "e2",
    studentId: "s1",
    day: "Day 2",
    createdAt: "2026-07-17T10:00:00.000Z",
    type: "progress",
    text: "今天访谈了 12 个同学。10 个人说期末会扔书,8 个人说便宜会买二手。但有人提醒我:书的新旧程度差别很大,得能看到实物。这点我没想到。",
  },
  {
    id: "e1",
    studentId: "s1",
    day: "Day 1",
    createdAt: "2026-07-16T10:00:00.000Z",
    type: "idea",
    text: "开营第一天。我注意到每学期末,宿舍楼下都堆着被扔掉的教材,很多还很新。我想做一个让同学之间转手教材的方式。问题:浪费 + 新书太贵。",
  },
];

export const capabilities: Capability[] = [
  {
    dimension: "用户思维",
    status: "shown",
    evidence: "动手前先访谈 12 人,把“书况”约束写进方案。",
    source: "Day 2",
  },
  {
    dimension: "执行力",
    status: "shown",
    evidence: "9 天连续记录无断更;想法第二天即落地 MVP。",
    source: "Day 3",
  },
  {
    dimension: "抗挫与迭代",
    status: "shown",
    evidence: "首单流失后 2 天内把拒绝转化为分档定价。",
    source: "Day 3",
  },
  {
    dimension: "复盘能力",
    status: "shown",
    evidence: "主动总结出“先问再做”。",
    source: "Day 7",
  },
  {
    dimension: "商业判断",
    status: "developing",
    evidence: "已意识到定价需要参考体系;抽成 / 单位经济仍在早期。",
    source: "Day 7",
  },
];

// 作品集 7-section(静态骨架;User Discovery / Build & Iteration / Feedback 会被「过程记录」动态补充)
export const portfolioSections: PortfolioSection[] = [
  {
    title: "About the Builder",
    subtitle: "关于创造者",
    body: "Yeyang,15 岁,Flagship Camp。动机:看到教材被扔,想做点改变。",
  },
  {
    title: "Project Overview",
    subtitle: "项目概览",
    body: "翻篇——校园二手教材流转。问题:浪费 + 新书贵 + 缺可信渠道。目标用户:本校学生。",
  },
  {
    title: "User Discovery",
    subtitle: "用户发现",
    body: "访谈 12 人,8/12 愿买二手(前提能看书况)。关键洞察:“书况”是用户自己提出的、原本没想到的约束。",
  },
  {
    title: "Build & Iteration",
    subtitle: "构建与迭代",
    body: "Day 3 用微信群 + 表格零成本上线 MVP;首单流失后改为按书况分三档定价。",
  },
  {
    title: "Feedback",
    subtitle: "反馈",
    body: "潜在买家:“和网上新书比没便宜多少” → 回应:引入分档定价参考区间。",
  },
  {
    title: "Decisions & Pivots",
    subtitle: "决策与转向",
    body: "不写小程序,先用最轻 MVP 验证;定价从“卖家随便填”改成“分档参考”。",
  },
  {
    title: "Reflection & Growth",
    subtitle: "反思与成长",
    body: "学到“先问再做”。下一步:在另一栋宿舍楼复制。",
  },
];

export const digest: DigestContent = {
  subject: "翻篇 · 第 1 周成长周报 — Yeyang",
  greeting: "Yeyang 家长,您好:",
  intro: "本周 Yeyang 启动了第一个项目「翻篇」——一个校园二手教材流转的尝试。",
  bullets: [
    "没有一上来就做产品,而是先访谈了 12 位同学,确认了需求。",
    "第一笔交易没成时,用两天把问题改成了分档定价。",
    "本周完成第一笔付费交易(¥45),累计 8 笔、6 位复购用户。",
  ],
  oneLiner: "学会了“先问再做”。",
  eduPerspective:
    "比起这 ¥320,更值得记住的是 Yeyang 面对拒绝时的反应——把它当成数据,而不是打击。这种习惯,会一直陪着 ta。",
  footer: "本周报由 OMNIAPATH 基于 Yeyang 的真实记录自动生成 · 人工复核后发送",
};

// ── 结构化捕捉种子(访谈 / 迭代 / 反馈)──────────────────────────

export const seedInterviews: InterviewLog[] = [
  {
    id: "iv1",
    createdAt: "2026-07-17T10:30:00.000Z",
    intervieweeType: "同宿舍楼同学",
    acquainted: true,
    goal: "验证「期末会扔书 + 愿意买二手」是否成立",
    keyQuotes: "“便宜的话我肯定买二手,但得让我看到书到底有多新。”",
    painPoints: "看不到书况,不敢买;新书太贵。",
    surprises: "“书况”是同学自己提出来的约束,我原本完全没想到。",
  },
  {
    id: "iv2",
    createdAt: "2026-07-17T14:00:00.000Z",
    intervieweeType: "高年级学长",
    acquainted: false,
    goal: "了解高年级处理旧教材的真实做法",
    keyQuotes: "“我的书最后都堆着,懒得卖,没渠道。”",
    painPoints: "缺少省事、可信的转手渠道。",
    surprises: "不是不想卖,是嫌麻烦——便利性比价格更关键。",
  },
];

export const seedIterations: IterationEvent[] = [
  {
    id: "it1",
    createdAt: "2026-07-18T11:00:00.000Z",
    version: "分档定价 v1",
    whatChanged: "定价从「卖家随便填」改成按书况分三档(九成新 / 七成新 / 五成新)。",
    whyChanged: "来自潜在买家反馈:“和网上新书比没便宜多少”。",
    result: "卖家有了参考区间,定价更合理,买家更愿意下单。",
    nextQuestion: "这套定价在另一栋宿舍楼是否同样成立?",
  },
];

export const seedFeedbacks: FeedbackItem[] = [
  {
    id: "fb1",
    createdAt: "2026-07-18T09:00:00.000Z",
    source: "用户",
    content: "第一个想买的人:“和网上新书比没便宜多少”,最后没买。",
    response: "把定价改成按书况分三档,给出参考区间。",
    causedIteration: true,
  },
  {
    id: "fb2",
    createdAt: "2026-07-19T09:00:00.000Z",
    source: "自我",
    content: "复盘:如果第一天就去写小程序,现在还在改 bug。",
    response: "继续用最轻的微信群 + 表格,先把交易量做起来。",
    causedIteration: false,
  },
];
