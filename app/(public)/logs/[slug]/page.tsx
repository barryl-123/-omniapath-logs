import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { students } from "@/data/students";
import StageBadge from "@/components/StageBadge";
import MetricsBlock from "@/components/MetricsBlock";
import LogTimeline from "@/components/LogTimeline";

export function generateStaticParams() {
  return students.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(
  props: PageProps<"/logs/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const student = students.find((s) => s.slug === slug);
  if (!student) return { title: "Not found — OMNIAPATH Logs" };
  return {
    title: `${student.name} — ${student.venture.name} · OMNIAPATH Logs`,
    description: `${student.venture.tagline}. Build log from ${student.name}, ${student.program}.`,
  };
}

export default async function StudentLogPage(
  props: PageProps<"/logs/[slug]">
) {
  const { slug } = await props.params;
  const student = students.find((s) => s.slug === slug);
  if (!student) notFound();

  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
      <Link
        href="/"
        className="inline-flex items-center text-sm text-[color:var(--muted)] hover:text-[color:var(--foreground)] transition-colors"
      >
        ← All students
      </Link>

      <header className="mt-10">
        <h1 className="text-5xl sm:text-6xl font-semibold tracking-tight text-[color:var(--foreground)]">
          {student.name}
        </h1>
        <p className="mt-3 text-base text-[color:var(--muted)]">
          {student.age} · {student.program}
        </p>

        <div className="mt-10 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs font-medium uppercase tracking-wider text-[color:var(--muted)]">
                Currently building
              </div>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[color:var(--foreground)]">
                {student.venture.name}
              </h2>
              <p className="mt-2 text-base leading-relaxed text-zinc-700">
                {student.venture.tagline}
              </p>
            </div>
            <StageBadge stage={student.venture.stage} />
          </div>
          {student.venture.url && (
            <a
              href={student.venture.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center text-sm font-medium text-[color:var(--accent)] hover:underline"
            >
              {student.venture.url.replace(/^https?:\/\//, "")} →
            </a>
          )}
        </div>
      </header>

      <section className="mt-12">
        <h2 className="text-sm font-medium uppercase tracking-wider text-[color:var(--muted)] mb-4">
          Metrics
        </h2>
        <MetricsBlock metrics={student.metrics} />
      </section>

      <section className="mt-16">
        <h2 className="text-sm font-medium uppercase tracking-wider text-[color:var(--muted)] mb-8">
          Build Log
        </h2>
        <LogTimeline logs={student.logs} />
      </section>
    </div>
  );
}
