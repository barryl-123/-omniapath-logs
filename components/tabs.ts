export type TabKey = "timeline" | "capture" | "portfolio" | "report" | "digest";
export type TabGroup = "input" | "output";

// 前两个 = 录入(input);后三个 = AI 产出(output)
export const TABS: { key: TabKey; group: TabGroup }[] = [
  { key: "timeline", group: "input" },
  { key: "capture", group: "input" },
  { key: "portfolio", group: "output" },
  { key: "report", group: "output" },
  { key: "digest", group: "output" },
];
