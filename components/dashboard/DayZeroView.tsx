import type { Student } from "@/data/students";

export default function DayZeroView({ student }: { student: Student }) {
  return (
    <div className="space-y-12">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          欢迎到营,{student.name.split(" ")[0]}
        </h1>
        <p className="text-base text-zinc-700">
          今天是入住日。明天 9:00 正式开营。
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xs font-medium uppercase tracking-wider text-[color:var(--muted)]">
          Check-in
        </h2>
        <ul className="space-y-2 text-sm text-zinc-800 leading-relaxed">
          <li>· 营地:德威营地(地址 TBD)</li>
          <li>· Check-in 时间:14:00 – 18:00</li>
          <li>· 紧急联系人:Barry / +86 TBD</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xs font-medium uppercase tracking-wider text-[color:var(--muted)]">
          Tonight
        </h2>
        <ul className="space-y-2 text-sm text-zinc-800 leading-relaxed">
          <li>· 18:30 欢迎晚餐</li>
          <li>· 20:00 破冰 + Cohort 自我介绍</li>
          <li>· 21:30 自由时间</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xs font-medium uppercase tracking-wider text-[color:var(--muted)]">
          For tomorrow
        </h2>
        <ul className="space-y-2 text-sm text-zinc-800 leading-relaxed">
          <li>· 9:00 个人想法路演 — 准备一个 60 秒口头介绍</li>
          <li>· 把今天的入住感受用语音录下来</li>
        </ul>
      </section>
    </div>
  );
}
