export default function SiteFooter() {
  return (
    <footer className="border-t border-[color:var(--border)] mt-24">
      <div className="mx-auto max-w-5xl px-6 py-10 text-center text-sm text-[color:var(--muted)]">
        Part of{" "}
        <a
          href="https://omniapath.com"
          className="text-[color:var(--foreground)] hover:underline"
        >
          OMNIAPATH
        </a>{" "}
        — From First Idea to First Customer.
      </div>
    </footer>
  );
}
