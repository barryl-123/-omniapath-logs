import type { LogEntry, Capability } from "@/data/types";

// ─────────────────────────────────────────────────────────────
// Phase 2 · AI Portfolio Assistant(目标:阿里云 百炼 / 通义千问)。
// 职责是把真实 evidence 整理成可展示的成长叙事 —— 不是聊天教练。
// 本次【只留接口签名,不实现、不调用】。
//
// 护栏(上线时必须守住):
//   能做:总结访谈洞察、把记录整理成 portfolio 草稿、建议展示哪些 evidence、
//        帮学生把反思写具体、按受众生成不同摘要。
//   不能做:编造用户反馈、夸大成果、未经确认自动公开、代替学生表达、生成误导材料。
//   每条信号必须挂回具体记录(证据可追溯),并经导师复核后才进入 portfolio。
// ─────────────────────────────────────────────────────────────
export async function analyzeEntries(_entries: LogEntry[]): Promise<Capability[]> {
  throw new Error(
    "not implemented — Phase 2 (Alibaba Cloud AI: 百炼 / 通义千问)",
  );
}
