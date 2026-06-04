export type Cohort = {
  id: string;
  name: string;
  camp_start_date: string;
  camp_day_one_date: string;
  total_days: number;
};

export type StudentPhase =
  | { kind: "onboarding" }
  | { kind: "day_0" }
  | { kind: "day_n"; day: number }
  | { kind: "post_camp" };

export const OMNIAPATH_2026: Cohort = {
  id: "cohort-2026-summer",
  name: "OMNIAPATH 2026 Summer",
  camp_start_date: "2026-07-15",
  camp_day_one_date: "2026-07-16",
  total_days: 9,
};

function parseDateUTC(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

function daysBetweenUTC(from: Date, to: Date): number {
  const ms = to.getTime() - from.getTime();
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

export function getStudentPhase(
  cohort: Cohort,
  todayIso: string
): StudentPhase {
  const today = parseDateUTC(todayIso);
  const moveIn = parseDateUTC(cohort.camp_start_date);
  const dayOne = parseDateUTC(cohort.camp_day_one_date);

  if (today < moveIn) return { kind: "onboarding" };
  if (today.getTime() === moveIn.getTime()) return { kind: "day_0" };

  const dayNumber = daysBetweenUTC(dayOne, today) + 1;
  if (dayNumber >= 1 && dayNumber <= cohort.total_days) {
    return { kind: "day_n", day: dayNumber };
  }
  return { kind: "post_camp" };
}

export function phaseLabel(phase: StudentPhase): string {
  switch (phase.kind) {
    case "onboarding":
      return "Onboarding";
    case "day_0":
      return "Day 0 · Move-in";
    case "day_n":
      return `Day ${phase.day} of ${OMNIAPATH_2026.total_days}`;
    case "post_camp":
      return "Post-camp";
  }
}

export function todayIso(): string {
  const d = new Date();
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(
    2,
    "0"
  )}-${String(d.getUTCDate()).padStart(2, "0")}`;
}
