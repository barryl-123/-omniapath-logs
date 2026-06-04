import type { DeliverableType } from "@/data/curriculum";

export type Submission = {
  id: string;
  student_slug: string;
  day_number: number;
  deliverable_type: DeliverableType;
  content_text?: string;
  external_url?: string;
  is_published: boolean;
  submitted_at: string;
  updated_at: string;
};

const KEY_PREFIX = "omniapath:submissions";

function key(studentSlug: string): string {
  return `${KEY_PREFIX}:${studentSlug}`;
}

function readAll(studentSlug: string): Submission[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(key(studentSlug));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAll(studentSlug: string, subs: Submission[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key(studentSlug), JSON.stringify(subs));
  window.dispatchEvent(
    new CustomEvent("omniapath:submissions-changed", {
      detail: { studentSlug },
    })
  );
}

export function getSubmissionsForDay(
  studentSlug: string,
  dayNumber: number
): Submission[] {
  return readAll(studentSlug).filter((s) => s.day_number === dayNumber);
}

export function getAllSubmissions(studentSlug: string): Submission[] {
  return readAll(studentSlug);
}

export function getSubmissionForDeliverable(
  studentSlug: string,
  dayNumber: number,
  deliverableType: DeliverableType
): Submission | undefined {
  return readAll(studentSlug).find(
    (s) =>
      s.day_number === dayNumber && s.deliverable_type === deliverableType
  );
}

export function upsertSubmission(input: {
  student_slug: string;
  day_number: number;
  deliverable_type: DeliverableType;
  content_text?: string;
  external_url?: string;
}): Submission {
  const all = readAll(input.student_slug);
  const now = new Date().toISOString();
  const existingIdx = all.findIndex(
    (s) =>
      s.day_number === input.day_number &&
      s.deliverable_type === input.deliverable_type
  );
  if (existingIdx >= 0) {
    const updated: Submission = {
      ...all[existingIdx],
      content_text: input.content_text,
      external_url: input.external_url,
      updated_at: now,
    };
    all[existingIdx] = updated;
    writeAll(input.student_slug, all);
    return updated;
  }
  const created: Submission = {
    id: `sub_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    student_slug: input.student_slug,
    day_number: input.day_number,
    deliverable_type: input.deliverable_type,
    content_text: input.content_text,
    external_url: input.external_url,
    is_published: false,
    submitted_at: now,
    updated_at: now,
  };
  writeAll(input.student_slug, [created, ...all]);
  return created;
}

export function togglePublish(
  studentSlug: string,
  submissionId: string
): void {
  const all = readAll(studentSlug);
  const idx = all.findIndex((s) => s.id === submissionId);
  if (idx < 0) return;
  all[idx] = { ...all[idx], is_published: !all[idx].is_published };
  writeAll(studentSlug, all);
}

export function deleteSubmission(
  studentSlug: string,
  submissionId: string
): void {
  writeAll(
    studentSlug,
    readAll(studentSlug).filter((s) => s.id !== submissionId)
  );
}
