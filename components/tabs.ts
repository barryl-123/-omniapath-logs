export type TabKey =
  | "timeline"
  | "progress"
  | "capture"
  | "portfolio"
  | "report"
  | "digest";
export type TabGroup = "input" | "output";

// 录入(input) + AI 产出(output)
export const TABS: { key: TabKey; group: TabGroup }[] = [
  { key: "timeline", group: "input" },
  { key: "progress", group: "input" },
  { key: "capture", group: "input" },
  { key: "portfolio", group: "output" },
  { key: "report", group: "output" },
  { key: "digest", group: "output" },
];
