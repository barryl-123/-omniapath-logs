import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="border-b border-[color:var(--border)]">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <Link
          href="/"
          className="text-base font-semibold tracking-tight text-[color:var(--foreground)]"
        >
          OMNIAPATH <span className="text-[color:var(--muted)]">Logs</span>
        </Link>
        <a
          href="https://omniapath.com"
          className="text-sm text-[color:var(--muted)] hover:text-[color:var(--foreground)] transition-colors"
        >
          omniapath.com →
        </a>
      </div>
    </header>
  );
}
