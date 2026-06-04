import type { Student, LogEntry, Project, Capability } from "./types";

export const student: Student = {
  id: "s1",
  name: "林子睿",
  age: 15,
  program: "Flagship Camp",
};

export const project: Project = {
  id: "p1",
  studentId: "s1",
  name: "翻篇",
  tagline: "校园二手教材流转 · 让旧教材流动起来,而不是被扔掉。",
  problem: "每学期末大量教材被丢弃;新书价格高;学生之间缺少可信的转手渠道。",
  validation: "12 次同学访谈,8/12 表示愿意购买二手——前提是能看到书况。",
  solution:
    "基于微信的轻量挂单机制:卖家提供书况照片与分档价格,买家在群里直接对接。",
  mvp: "微信群 + 在线表格,零开发成本上线。",
  businessModel: "早期不抽成,先做交易量;后续对高价值教材收取小额撮合费。",
  outcomes: ["8 笔成交", "¥320 GMV", "6 名复购用户", "首位付费用户已达成"],
  learnings:
    "先验证需求再做产品;用户会教你你想不到的约束(书况);一次拒绝是一次定价数据。",
};

// 时间线种子数据(从新到旧)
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
    text: "先不写小程序了,太重。今天用一个微信群 + 在线表格做了最小版本:卖书的人填书名、价格、拍三张照片,买书的人在群里接。第一条挂单已经发出去了。",
    metrics: ["MVP 上线", "首条挂单"],
  },
  {
    id: "e2",
    studentId: "s1",
    day: "Day 2",
    createdAt: "2026-07-17T10:00:00.000Z",
    type: "progress",
    text: "今天访谈了 12 个同学。10 个人说期末会扔书,8 个人说如果便宜会买二手。但有人提醒我:书的新旧程度差别很大,得能看到实物。这点我没想到。",
  },
  {
    id: "e1",
    studentId: "s1",
    day: "Day 1",
    createdAt: "2026-07-16T10:00:00.000Z",
    type: "idea",
    text: "开营第一天。我注意到每学期末,宿舍楼下都堆着被扔掉的教材,很多还很新。我想做一个让同学之间转手教材的方式,不用全买新的。问题先记下来:浪费 + 新书太贵。",
  },
];

// 成长报告:能力卡片(证据导向,不打分)
export const capabilities: Capability[] = [
  {
    dimension: "用户思维",
    status: "shown",
    evidence: "动手前先访谈 12 人,并把用户提出的“书况”约束写进方案。",
    source: "Day 2",
  },
  {
    dimension: "执行力",
    status: "shown",
    evidence: "9 天连续记录无断更;想法第二天即落地为可用 MVP。",
    source: "Day 3",
  },
  {
    dimension: "抗挫与迭代",
    status: "shown",
    evidence: "首单流失后 2 天内,把一次拒绝转化为分档定价的产品改动。",
    source: "Day 3",
  },
  {
    dimension: "复盘能力",
    status: "shown",
    evidence: "主动总结出“先问再做”的方法论,并能说明若不这样会怎样。",
    source: "Day 7",
  },
  {
    dimension: "商业判断",
    status: "developing",
    evidence: "已意识到定价需要参考体系;对抽成与单位经济仍在早期思考。",
    source: "Day 7",
  },
];
