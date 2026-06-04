"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { students } from "@/data/students";

const DATE_PRESETS = [
  { label: "Onboarding", date: "2026-05-07" },
  { label: "Day 0 · Move-in", date: "2026-07-15" },
  { label: "Day 1", date: "2026-07-16" },
  { label: "Day 3 · BP Due", date: "2026-07-18" },
  { label: "Day 6 · Pitch", date: "2026-07-21" },
  { label: "Day 9 · Demo", date: "2026-07-24" },
  { label: "Post-camp", date: "2026-07-31" },
];

export default function DevControls({
  studentSlug,
  date,
}: {
  studentSlug: string;
  date: string;
}) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  function go(nextStudent: string, nextDate: string) {
    router.push(`/dashboard?student=${nextStudent}&date=${nextDate}`);
    setOpen(false);
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Dev controls"
        className="rounded-md p-1.5 text-[color:var(--muted)] hover:bg-zinc-100 hover:text-[color:var(--foreground)] transition-colors"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-64 rounded-lg border border-[color:var(--border)] bg-white p-3 shadow-lg z-10">
          <div className="text-[10px] font-medium uppercase tracking-wider text-[color:var(--muted)] mb-1.5">
            Student
          </div>
          <div className="space-y-0.5 mb-3">
            {students.map((s) => (
              <button
                key={s.slug}
                onClick={() => go(s.slug, date)}
                className={`block w-full text-left rounded-md px-2 py-1 text-sm transition-colors ${
                  s.slug === studentSlug
                    ? "bg-[color:var(--foreground)] text-white"
                    : "text-zinc-700 hover:bg-zinc-100"
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>
          <div className="text-[10px] font-medium uppercase tracking-wider text-[color:var(--muted)] mb-1.5">
            Jump to
          </div>
          <div className="space-y-0.5">
            {DATE_PRESETS.map((p) => (
              <button
                key={p.date}
                onClick={() => go(studentSlug, p.date)}
                className={`block w-full text-left rounded-md px-2 py-1 text-sm transition-colors ${
                  p.date === date
                    ? "bg-[color:var(--foreground)] text-white"
                    : "text-zinc-700 hover:bg-zinc-100"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
