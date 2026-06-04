import type { Capability } from "./types";

// 成长报告 + 家长周报:本版为【静态占位】(无 AI、无打分)。
// 仅对 demo 学生「林子睿」提供示例内容;其他学生显示空状态。
// Phase 2 会由 AI 分析层生成、导师复核后才呈现。

export interface DigestContent {
  subject: string;
  greeting: string;
  intro: string;
  bullets: string[];
  oneLiner: string;
  eduPerspective: string;
  footer: string;
}

export interface StaticReport {
  capabilities: Capability[];
  digest: DigestContent | null;
}

const REPORTS: Record<string, StaticReport> = {
  林子睿: {
    capabilities: [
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
    ],
    digest: {
      subject: "翻篇 · 第 1 周成长周报 — 林子睿",
      greeting: "林子睿家长,您好:",
      intro:
        "本周子睿启动了他的第一个项目「翻篇」——一个校园二手教材流转的尝试。",
      bullets: [
        "他没有一上来就做产品,而是先访谈了 12 位同学,确认了需求。",
        "第一笔交易没成时,他用两天把问题改成了分档定价。",
        "本周完成第一笔付费交易(¥45),累计 8 笔、6 位复购用户。",
      ],
      oneLiner: "他学会了“先问再做”。",
      eduPerspective:
        "比起这 ¥320,更值得记住的是子睿面对拒绝时的反应——他把它当成数据,而不是打击。这种习惯,会一直陪着他。",
      footer: "本周报由 OMNIAPATH 基于子睿的真实记录自动生成 · 人工复核后发送",
    },
  },
};

export function getStaticReport(name: string): StaticReport {
  return REPORTS[name] ?? { capabilities: [], digest: null };
}
