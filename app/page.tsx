import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getProfile, getProject, getEntries } from "@/lib/repo";
import { getStaticReport } from "@/data/reports";
import { App } from "@/components/App";
import type { Student } from "@/data/types";

export default async function Page() {
  const supabase = await createClient();

  let userId: string | null = null;
  let userEmail: string | null = null;
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    userId = user?.id ?? null;
    userEmail = user?.email ?? null;
  } catch {
    userId = null;
  }

  if (!userId) redirect("/login");

  const [profile, project, entries] = await Promise.all([
    getProfile(supabase, userId),
    getProject(supabase, userId),
    getEntries(supabase, userId),
  ]);

  // profile 正常由数据库触发器创建;兜底防止白屏
  const student: Student = profile ?? {
    id: userId,
    name: userEmail ?? "学员",
    age: 0,
    program: "",
    isAdmin: false,
  };

  const report = getStaticReport(student.name);

  return (
    <App
      student={student}
      project={project}
      initialEntries={entries}
      capabilities={report.capabilities}
      digest={report.digest}
    />
  );
}
