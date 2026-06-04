import type { SupabaseClient } from "@supabase/supabase-js";
import type { Student, Project, LogEntry, EntryType } from "@/data/types";

// ─────────────────────────────────────────────────────────────
// Repository 层:本应用所有数据访问都走这里。
// Phase 2 后端迁到阿里云(OSS + 百炼)时,只改这一层,上层不动。
// 这里负责 DB 行(snake_case)↔ 应用模型(camelCase)的映射。
// ─────────────────────────────────────────────────────────────

type ProfileRow = {
  id: string;
  name: string;
  age: number | null;
  program: string | null;
  is_admin: boolean;
};

type ProjectRow = {
  id: string;
  student_id: string;
  name: string;
  tagline: string | null;
  problem: string | null;
  validation: string | null;
  solution: string | null;
  mvp: string | null;
  business_model: string | null;
  outcomes: unknown;
  learnings: string | null;
};

type EntryRow = {
  id: string;
  student_id: string;
  project_id: string | null;
  type: string;
  text: string;
  metrics: unknown;
  day: string | null;
  created_at: string;
};

function toStudent(r: ProfileRow): Student {
  return {
    id: r.id,
    name: r.name,
    age: r.age ?? 0,
    program: r.program ?? "",
    isAdmin: r.is_admin,
  };
}

function toProject(r: ProjectRow): Project {
  return {
    id: r.id,
    studentId: r.student_id,
    name: r.name,
    tagline: r.tagline ?? "",
    problem: r.problem ?? "",
    validation: r.validation ?? "",
    solution: r.solution ?? "",
    mvp: r.mvp ?? "",
    businessModel: r.business_model ?? "",
    outcomes: Array.isArray(r.outcomes) ? (r.outcomes as string[]) : [],
    learnings: r.learnings ?? "",
  };
}

function toEntry(r: EntryRow): LogEntry {
  return {
    id: r.id,
    studentId: r.student_id,
    projectId: r.project_id,
    type: r.type as EntryType,
    text: r.text,
    metrics: Array.isArray(r.metrics) ? (r.metrics as string[]) : [],
    day: r.day ?? "",
    createdAt: r.created_at,
  };
}

export async function getProfile(
  sb: SupabaseClient,
  userId: string,
): Promise<Student | null> {
  const { data } = await sb
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();
  return data ? toStudent(data as ProfileRow) : null;
}

export async function getProject(
  sb: SupabaseClient,
  userId: string,
): Promise<Project | null> {
  const { data } = await sb
    .from("projects")
    .select("*")
    .eq("student_id", userId)
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();
  return data ? toProject(data as ProjectRow) : null;
}

export async function getEntries(
  sb: SupabaseClient,
  userId: string,
): Promise<LogEntry[]> {
  const { data } = await sb
    .from("log_entries")
    .select("*")
    .eq("student_id", userId)
    .order("created_at", { ascending: false });
  return (data ?? []).map((r) => toEntry(r as EntryRow));
}

export interface NewEntryDraft {
  type: EntryType;
  text: string;
  metrics: string[];
  day: string;
}

// student_id 由调用方传入当前登录用户;RLS 的 with check 会再次强制 = auth.uid()
export async function createEntry(
  sb: SupabaseClient,
  userId: string,
  draft: NewEntryDraft,
): Promise<LogEntry | null> {
  const { data, error } = await sb
    .from("log_entries")
    .insert({
      student_id: userId,
      type: draft.type,
      text: draft.text,
      metrics: draft.metrics,
      day: draft.day,
    })
    .select("*")
    .single();
  if (error || !data) return null;
  return toEntry(data as EntryRow);
}
