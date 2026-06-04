export type TabKey = "timeline" | "portfolio" | "report" | "digest";

export const TABS: { key: TabKey; label: string }[] = [
  { key: "timeline", label: "成长时间线" },
  { key: "portfolio", label: "作品集" },
  { key: "report", label: "成长报告" },
  { key: "digest", label: "家长周报" },
];
