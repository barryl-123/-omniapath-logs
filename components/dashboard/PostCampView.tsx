import Link from "next/link";
import type { Student } from "@/data/students";
import PastDays from "./PastDays";

export default function PostCampView({ student }: { student: Student }) {
  return (
    <div className="space-y-12">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          营期结束了 — 但你的旅程才开始
        </h1>
        <p className="text-base text-zinc-700">
          Dashboard 进入只读。你的公开 logs 页面继续可见。
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xs font-medium uppercase tracking-wider text-[color:var(--muted)]">
          Your public page
        </h2>
        <Link
          href={`/logs/${student.slug}`}
          className="inline-block text-base text-[color:var(--accent)] hover:underline"
        >
          omniapath.com/logs/{student.slug} →
        </Link>
        <p className="text-xs text-[color:var(--muted)] leading-relaxed">
          公开提交会出现在那里(M7 接通整合)。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xs font-medium uppercase tracking-wider text-[color:var(--muted)]">
          Your 9 days
        </h2>
        <PastDays studentSlug={student.slug} currentDay={10} />
      </section>
    </div>
  );
}
