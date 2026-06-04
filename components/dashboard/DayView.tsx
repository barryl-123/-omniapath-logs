import type { Student } from "@/data/students";
import { getCurriculumDay } from "@/data/curriculum";
import InlineDeliverable from "./InlineDeliverable";
import InlineCoach from "./InlineCoach";
import PastDays from "./PastDays";

export default function DayView({
  student,
  day,
}: {
  student: Student;
  day: number;
}) {
  const curr = getCurriculumDay(day);

  if (!curr) {
    return (
      <p className="text-sm text-[color:var(--muted)]">
        Day {day} 还没填课表内容。
      </p>
    );
  }

  return (
    <div className="space-y-12">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          {curr.theme_zh}
        </h1>
        <p className="text-sm text-[color:var(--muted)]">{curr.theme_en}</p>
        <p className="text-base text-zinc-700 pt-2">{curr.subtitle}</p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xs font-medium uppercase tracking-wider text-[color:var(--muted)]">
          Today
        </h2>
        <ol className="space-y-2.5">
          {curr.schedule.map((b, i) => (
            <li key={i} className="grid grid-cols-[6rem_1fr] gap-4">
              <span className="text-sm text-[color:var(--muted)] tabular-nums">
                {b.time}
              </span>
              <span className="text-sm text-zinc-800 leading-relaxed">
                {b.title}
              </span>
            </li>
          ))}
        </ol>
        {curr.pedagogy_note && (
          <p className="pt-2 text-sm italic text-amber-900 leading-relaxed">
            💡 {curr.pedagogy_note}
          </p>
        )}
      </section>

      <section>
        <h2 className="text-xs font-medium uppercase tracking-wider text-[color:var(--muted)] mb-3">
          To ship today
        </h2>
        <div className="divide-y divide-[color:var(--border)]">
          {curr.required_deliverables.map((d) => (
            <InlineDeliverable
              key={d}
              studentSlug={student.slug}
              dayNumber={curr.day_number}
              deliverableType={d}
            />
          ))}
        </div>
      </section>

      {curr.ai_coach_prompts.length > 0 && (
        <section>
          <h2 className="text-xs font-medium uppercase tracking-wider text-[color:var(--muted)] mb-3">
            AI Coach
          </h2>
          <InlineCoach prompts={curr.ai_coach_prompts} />
        </section>
      )}

      <section>
        <h2 className="text-xs font-medium uppercase tracking-wider text-[color:var(--muted)] mb-3">
          Past
        </h2>
        <PastDays
          studentSlug={student.slug}
          currentDay={curr.day_number}
        />
      </section>
    </div>
  );
}
