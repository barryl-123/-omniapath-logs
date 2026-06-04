import type { LogEntry, Capability } from "@/data/types";

// ─────────────────────────────────────────────────────────────
// Phase 2 · AI 成长分析层(目标:阿里云 百炼 / 通义千问)。
// 本次【只留接口签名,不实现、不调用】。
// 约束(沿用产品红线):输出的每条能力信号必须能挂回具体记录(证据可追溯),
// 不输出脱离证据的分数;且需经导师复核后才进入报告 / Portfolio。
// ─────────────────────────────────────────────────────────────
export async function analyzeEntries(_entries: LogEntry[]): Promise<Capability[]> {
  throw new Error(
    "not implemented — Phase 2 (Alibaba Cloud AI: 百炼 / 通义千问)",
  );
}
