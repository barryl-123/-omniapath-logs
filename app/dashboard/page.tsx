import { notFound } from "next/navigation";
import { students } from "@/data/students";
import {
  OMNIAPATH_2026,
  getStudentPhase,
  phaseLabel,
  todayIso,
} from "@/data/cohort";
import StudentTopBar from "@/components/dashboard/StudentTopBar";
import OnboardingView from "@/components/dashboard/OnboardingView";
import DayZeroView from "@/components/dashboard/DayZeroView";
import DayView from "@/components/dashboard/DayView";
import PostCampView from "@/components/dashboard/PostCampView";

function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default async function DashboardPage(
  props: PageProps<"/dashboard">
) {
  const sp = await props.searchParams;
  const studentSlug =
    typeof sp.student === "string" ? sp.student : students[0].slug;
  const date = typeof sp.date === "string" ? sp.date : todayIso();

  const student = students.find((s) => s.slug === studentSlug);
  if (!student) notFound();

  const phase = getStudentPhase(OMNIAPATH_2026, date);
  const subline = `${phaseLabel(phase)} · ${formatDate(date)}`;

  return (
    <div className="mx-auto max-w-2xl px-6 py-10 sm:py-14">
      <StudentTopBar student={student} date={date} subline={subline} />
      <div className="mt-12">
        {phase.kind === "onboarding" && (
          <OnboardingView student={student} />
        )}
        {phase.kind === "day_0" && <DayZeroView student={student} />}
        {phase.kind === "day_n" && (
          <DayView student={student} day={phase.day} />
        )}
        {phase.kind === "post_camp" && (
          <PostCampView student={student} />
        )}
      </div>
    </div>
  );
}
