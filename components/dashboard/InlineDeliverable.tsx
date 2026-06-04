"use client";

import { useEffect, useState } from "react";
import {
  DELIVERABLES,
  type DeliverableMeta,
} from "@/data/deliverables";
import {
  upsertSubmission,
  togglePublish,
  deleteSubmission,
  getSubmissionForDeliverable,
  type Submission,
} from "@/lib/submissions";

export default function InlineDeliverable({
  studentSlug,
  dayNumber,
  deliverableType,
}: {
  studentSlug: string;
  dayNumber: number;
  deliverableType: keyof typeof DELIVERABLES;
}) {
  const meta: DeliverableMeta = DELIVERABLES[deliverableType];
  const [submission, setSubmission] = useState<Submission | undefined>(
    undefined
  );
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    const refresh = () => {
      const s = getSubmissionForDeliverable(
        studentSlug,
        dayNumber,
        deliverableType
      );
      setSubmission(s);
      setDraft(s?.content_text ?? s?.external_url ?? "");
    };
    refresh();
    const handler = () => refresh();
    window.addEventListener("omniapath:submissions-changed", handler);
    return () =>
      window.removeEventListener(
        "omniapath:submissions-changed",
        handler
      );
  }, [studentSlug, dayNumber, deliverableType]);

  const submitted = !!submission;
  const showForm = !submitted || editing;

  function handleSave() {
    const trimmed = draft.trim();
    if (!trimmed) return;
    if (meta.input_kind === "url") {
      upsertSubmission({
        student_slug: studentSlug,
        day_number: dayNumber,
        deliverable_type: deliverableType,
        external_url: trimmed,
      });
    } else {
      upsertSubmission({
        student_slug: studentSlug,
        day_number: dayNumber,
        deliverable_type: deliverableType,
        content_text: trimmed,
      });
    }
    setEditing(false);
  }

  function handleDelete() {
    if (!submission) return;
    if (!window.confirm(`删除这条 ${meta.label}?`)) return;
    deleteSubmission(studentSlug, submission.id);
  }

  return (
    <div className="py-4 first:pt-0 last:pb-0">
      <div className="flex items-baseline justify-between gap-3 mb-2">
        <div className="flex items-baseline gap-2">
          <span
            className={`inline-block h-1.5 w-1.5 rounded-full ${
              submitted ? "bg-emerald-500" : "bg-zinc-300"
            }`}
          />
          <h3 className="text-base font-medium text-[color:var(--foreground)]">
            {meta.label}
          </h3>
        </div>
        {submitted && meta.publishable && (
          <button
            onClick={() => togglePublish(studentSlug, submission.id)}
            className={`text-xs transition-colors ${
              submission.is_published
                ? "text-[color:var(--accent)]"
                : "text-[color:var(--muted)] hover:text-[color:var(--foreground)]"
            }`}
          >
            {submission.is_published ? "Public" : "Private"}
          </button>
        )}
      </div>
      <p className="text-xs text-[color:var(--muted)] mb-3 leading-relaxed">
        {meta.description}
      </p>

      {showForm && (
        <div className="space-y-2">
          {meta.input_kind === "textarea" ? (
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={meta.textarea_placeholder}
              rows={4}
              className="w-full resize-y rounded-md border border-[color:var(--border)] bg-white px-3 py-2 text-sm leading-relaxed text-[color:var(--foreground)] focus:border-[color:var(--accent)] focus:outline-none"
            />
          ) : (
            <input
              type="url"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={meta.url_hint}
              className="w-full rounded-md border border-[color:var(--border)] bg-white px-3 py-2 text-sm text-[color:var(--foreground)] focus:border-[color:var(--accent)] focus:outline-none"
            />
          )}
          <div className="flex items-center gap-3 text-xs">
            <button
              onClick={handleSave}
              disabled={!draft.trim()}
              className="rounded-md bg-[color:var(--foreground)] px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              {submitted ? "Save" : "Submit"}
            </button>
            {editing && (
              <button
                onClick={() => {
                  setEditing(false);
                  setDraft(
                    submission?.content_text ??
                      submission?.external_url ??
                      ""
                  );
                }}
                className="text-[color:var(--muted)] hover:text-[color:var(--foreground)] transition-colors"
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      )}

      {submitted && !editing && (
        <div className="space-y-2">
          {meta.input_kind === "url" ? (
            <a
              href={submission.external_url}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-sm text-[color:var(--accent)] hover:underline break-all"
            >
              {submission.external_url} ↗
            </a>
          ) : (
            <p className="text-sm leading-relaxed text-zinc-700 whitespace-pre-wrap">
              {submission.content_text}
            </p>
          )}
          <div className="flex items-center gap-3 text-xs">
            <button
              onClick={() => setEditing(true)}
              className="text-[color:var(--muted)] hover:text-[color:var(--foreground)] transition-colors"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="text-[color:var(--muted)] hover:text-red-600 transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
