import { students } from "@/data/students";
import StudentCard from "@/components/StudentCard";

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
      <section className="max-w-2xl">
        <h1 className="text-5xl sm:text-6xl font-semibold tracking-tight text-[color:var(--foreground)]">
          OMNIAPATH Logs
        </h1>
        <p className="mt-5 text-lg italic text-[color:var(--muted)]">
          From First Idea to First Customer.
        </p>
        <p className="mt-6 text-base leading-relaxed text-zinc-700">
          Public build logs from OMNIAPATH students — every step from first
          idea to first paying customer, recorded as they ship.
        </p>
      </section>

      <section className="mt-20">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="text-sm font-medium uppercase tracking-wider text-[color:var(--muted)]">
            Currently Building
          </h2>
          <span className="text-sm text-[color:var(--muted)]">
            {students.length} {students.length === 1 ? "student" : "students"}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {students.map((student) => (
            <StudentCard key={student.slug} student={student} />
          ))}
        </div>
      </section>
    </div>
  );
}
