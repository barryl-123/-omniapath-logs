import Link from "next/link";
import type { Student } from "@/data/students";
import StageBadge from "./StageBadge";

export default function StudentCard({ student }: { student: Student }) {
  return (
    <Link
      href={`/logs/${student.slug}`}
      className="group block rounded-xl border border-[color:var(--border)] bg-white p-6 transition-all hover:border-zinc-400 hover:shadow-sm"
    >
      <div className="mb-4">
        <StageBadge stage={student.venture.stage} />
      </div>
      <h3 className="text-xl font-semibold tracking-tight text-[color:var(--foreground)]">
        {student.name}
      </h3>
      <p className="mt-1 text-sm text-[color:var(--muted)]">
        {student.age} · {student.program}
      </p>
      <div className="mt-5 border-t border-[color:var(--border)] pt-4">
        <p className="text-sm font-medium text-[color:var(--foreground)]">
          {student.venture.name}
        </p>
        <p className="mt-1 text-sm text-[color:var(--muted)] leading-relaxed">
          {student.venture.tagline}
        </p>
      </div>
      <div className="mt-5 flex items-center text-sm text-[color:var(--accent)] opacity-0 transition-opacity group-hover:opacity-100">
        View build log →
      </div>
    </Link>
  );
}
