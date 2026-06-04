import type { Student } from "@/data/students";

function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  const d = new Date(Date.UTC(year, month - 1, day));
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function LogTimeline({ logs }: { logs: Student["logs"] }) {
  const sorted = [...logs].sort((a, b) =>
    a.date < b.date ? 1 : a.date > b.date ? -1 : 0
  );

  if (sorted.length === 0) {
    return (
      <p className="text-sm text-[color:var(--muted)]">
        No log entries yet — check back soon.
      </p>
    );
  }

  return (
    <ol className="relative border-l border-[color:var(--border)] pl-8">
      {sorted.map((entry, idx) => (
        <li key={`${entry.date}-${idx}`} className="relative pb-10 last:pb-0">
          <span className="absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full bg-[color:var(--accent)] ring-4 ring-white" />
          <time className="text-xs font-medium uppercase tracking-wider text-[color:var(--muted)]">
            {formatDate(entry.date)}
          </time>
          <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-[color:var(--foreground)]">
            {entry.title}
          </h3>
          <p className="mt-2 text-base leading-relaxed text-zinc-700 whitespace-pre-line">
            {entry.body}
          </p>
        </li>
      ))}
    </ol>
  );
}
