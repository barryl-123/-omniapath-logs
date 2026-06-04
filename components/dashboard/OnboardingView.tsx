import type { Student } from "@/data/students";
import { OMNIAPATH_2026 } from "@/data/cohort";

export default function OnboardingView({ student }: { student: Student }) {
  const moveIn = new Date(OMNIAPATH_2026.camp_start_date + "T00:00:00Z");
  const enrolled = new Date(student.enrolled_at + "T00:00:00Z");
  const today = new Date();
  const daysSinceEnrolled = Math.max(
    0,
    Math.round((today.getTime() - enrolled.getTime()) / (1000 * 60 * 60 * 24))
  );
  const daysUntilCamp = Math.max(
    0,
    Math.round((moveIn.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
  );

  return (
    <div className="space-y-12">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          欢迎,{student.name.split(" ")[0]} 👋
        </h1>
        <p className="text-base text-zinc-700 leading-relaxed">
          离 7 月 15 日入住还有{" "}
          <span className="font-medium">{daysUntilCamp} 天</span>。你已经报名{" "}
          <span className="font-medium">{daysSinceEnrolled} 天</span>。
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xs font-medium uppercase tracking-wider text-[color:var(--muted)]">
          Before camp
        </h2>
        <ul className="space-y-2.5 text-sm text-zinc-800 leading-relaxed">
          <li>· 提交个人简介 + 一句话项目想法</li>
          <li>· 阅读营期手册(PDF)</li>
          <li>· 完成 OMNIAPATH 价值观自测</li>
          <li>· 用语音说一段:你想从这 9 天带走什么</li>
        </ul>
        <p className="pt-2 text-xs italic text-[color:var(--muted)]">
          Onboarding deliverables hooked up in the next pass.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xs font-medium uppercase tracking-wider text-[color:var(--muted)]">
          Read
        </h2>
        <ul className="space-y-2 text-sm text-zinc-800 leading-relaxed">
          <li>· The Mom Test —— 为什么用户访谈大多数都问错了</li>
          <li>· How to Get Startup Ideas —— Paul Graham</li>
          <li>· Designing Your Life —— Life Odyssey 介绍</li>
        </ul>
      </section>
    </div>
  );
}
