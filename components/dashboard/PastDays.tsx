"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CURRICULUM } from "@/data/curriculum";
import { DELIVERABLES } from "@/data/deliverables";
import {
  getAllSubmissions,
  type Submission,
} from "@/lib/submissions";

export default function PastDays({
  studentSlug,
  currentDay,
}: {
  studentSlug: string;
  currentDay: number;
}) {
  const [submissions, setSubmissions] = useState<Submission[]>([]);

  useEffect(() => {
    const refresh = () => setSubmissions(getAllSubmissions(studentSlug));
    refresh();
    const handler = () => refresh();
    window.addEventListener("omniapath:submissions-changed", handler);
    return () =>
      window.removeEventListener(
        "omniapath:submissions-changed",
        handler
      );
  }, [studentSlug]);

  const past = CURRICULUM.filter((d) => d.day_number < currentDay);
  if (past.length === 0) return null;

  return (
    <ul className="space-y-3">
      {past.map((d) => {
        const submitted = submissions.filter(
          (s) => s.day_number === d.day_number
        );
        return (
          <li key={d.day_number}>
            <Link
              href={`/dashboard?student=${studentSlug}&date=${d.date}`}
              className="block group"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm font-medium text-[color:var(--foreground)] group-hover:text-[color:var(--accent)] transition-colors">
                  Day {d.day_number} · {d.theme_zh}
                </span>
                <span className="text-xs text-[color:var(--muted)] tabular-nums whitespace-nowrap">
                  {submitted.length > 0
                    ? `${submitted.length} submitted`
                    : "—"}
                </span>
              </div>
              {submitted.length > 0 && (
                <div className="mt-1 text-xs text-[color:var(--muted)]">
                  {submitted
                    .map((s) => DELIVERABLES[s.deliverable_type].label)
                    .join(" · ")}
                </div>
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
