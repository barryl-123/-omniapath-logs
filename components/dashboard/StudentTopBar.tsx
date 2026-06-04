import Link from "next/link";
import type { Student } from "@/data/students";
import DevControls from "./DevControls";

export default function StudentTopBar({
  student,
  date,
  subline,
}: {
  student: Student;
  date: string;
  subline: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <Link
          href="/"
          className="text-xs text-[color:var(--muted)] hover:text-[color:var(--foreground)] transition-colors"
        >
          omniapath /
        </Link>
        <div className="mt-1 text-base font-medium text-[color:var(--foreground)]">
          {student.name}
        </div>
        <div className="text-xs text-[color:var(--muted)]">{subline}</div>
      </div>
      <DevControls studentSlug={student.slug} date={date} />
    </div>
  );
}
