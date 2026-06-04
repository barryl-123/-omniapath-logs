"use client";

import { useState } from "react";

export default function InlineCoach({
  prompts,
}: {
  prompts: string[];
}) {
  const [draft, setDraft] = useState("");

  return (
    <div className="space-y-3">
      {prompts.length > 0 && (
        <ul className="space-y-1.5">
          {prompts.map((p, i) => (
            <li key={i}>
              <button
                onClick={() => setDraft(p)}
                className="text-left text-sm leading-relaxed text-zinc-700 hover:text-[color:var(--foreground)] transition-colors"
              >
                <span className="text-[color:var(--accent)] mr-1.5">→</span>
                {p}
              </button>
            </li>
          ))}
        </ul>
      )}
      <div>
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="What's on your mind?"
          rows={2}
          className="w-full resize-y rounded-md border border-[color:var(--border)] bg-white px-3 py-2 text-sm leading-relaxed text-[color:var(--foreground)] focus:border-[color:var(--accent)] focus:outline-none"
        />
        <p className="mt-1.5 text-xs italic text-[color:var(--muted)]">
          Streaming coach activates in M4 — pick a prompt above to draft, or type your own.
        </p>
      </div>
    </div>
  );
}
