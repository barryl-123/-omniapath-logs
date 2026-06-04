import type { Student } from "@/data/students";

type Stage = Student["venture"]["stage"];

const stageStyles: Record<Stage, string> = {
  Idea: "bg-zinc-100 text-zinc-700 ring-zinc-200",
  "Building MVP": "bg-blue-50 text-blue-700 ring-blue-100",
  Live: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  "First Customer": "bg-amber-50 text-amber-800 ring-amber-100",
  Scaling: "bg-purple-50 text-purple-700 ring-purple-100",
};

export default function StageBadge({ stage }: { stage: Stage }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${stageStyles[stage]}`}
    >
      {stage}
    </span>
  );
}
