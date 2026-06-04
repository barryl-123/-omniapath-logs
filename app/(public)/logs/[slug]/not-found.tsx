import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <p className="text-sm font-medium uppercase tracking-wider text-[color:var(--muted)]">
        404
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[color:var(--foreground)]">
        Student not found
      </h1>
      <p className="mt-4 text-base text-[color:var(--muted)]">
        That log doesn&apos;t exist — yet.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center text-sm font-medium text-[color:var(--accent)] hover:underline"
      >
        ← Back to all students
      </Link>
    </div>
  );
}
