import Image from "next/image";
import Link from "next/link";
import {
  Tent,
  ArrowRight,
  BookOpen,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";

// 落地页(front door):hero + 核心闭环 + PORTFOLIO 会记录什么 → 进入产品(/app)
const LOOP = [
  { n: "01", icon: BookOpen, title: "每天记录", desc: "上传访谈、原型、反馈和反思" },
  { n: "02", icon: Sparkles, title: "AI 整理", desc: "AI 提炼信号、识别假设、给出追问" },
  {
    n: "03",
    icon: TrendingUp,
    title: "Portfolio 更新",
    desc: "自动生成成长时间线和证据页面",
  },
  {
    n: "04",
    icon: Users,
    title: "分享展示",
    desc: "生成可分享链接,给导师 / 家长 / 申请方看",
  },
];

const RECORDS = [
  { tag: "interview", label: "用户访谈" },
  { tag: "prototype", label: "产品迭代" },
  { tag: "feedback", label: "用户反馈" },
  { tag: "decision", label: "关键决策" },
  { tag: "reflection", label: "每周反思" },
  { tag: "timeline", label: "成长时间线" },
];

export function Landing() {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="h-1 bg-brand-blue" aria-hidden />

      {/* top bar */}
      <header className="border-b border-brand-line">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Image
            src="/omniapath-logo.png"
            alt="OMNIAPATH"
            width={860}
            height={168}
            priority
            className="h-7 w-auto"
          />
          <Link
            href="/app"
            className="text-sm text-brand-gray transition-colors hover:text-brand-ink"
          >
            进入工作台 →
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* hero */}
        <section className="mx-auto max-w-5xl px-6 pt-20 pb-16">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-tint px-3 py-1 text-sm font-medium text-brand-blue">
            <Tent size={15} strokeWidth={1.75} />
            暑假夏令营 · 9 天 Builder 体验
          </span>

          <h1 className="mt-6 text-5xl font-bold leading-[1.15] tracking-tight text-brand-ink sm:text-6xl">
            9 天,把想法变成
            <br />
            <span className="text-brand-blue italic">真实项目成长档案</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-brand-gray">
            每次用户访谈、每次产品迭代、每次反馈循环,都自动沉淀成一个可展示、可分享的个人
            ePortfolio。营期结束后还可以继续孵化。
          </p>

          <Link
            href="/app"
            className="mt-8 inline-flex items-center gap-2 bg-brand-blue px-6 py-3 text-base font-medium text-white transition-colors hover:bg-brand-blue-light"
          >
            开始创建项目
            <ArrowRight size={18} strokeWidth={2} />
          </Link>
        </section>

        {/* 核心闭环 */}
        <section className="mx-auto max-w-5xl px-6 pb-16">
          <h2 className="text-sm font-medium text-brand-gray">核心闭环</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LOOP.map(({ n, icon: Icon, title, desc }) => (
              <div key={n} className="border border-brand-line p-5">
                <span className="text-xs font-medium tabular-nums text-brand-gray">
                  {n}
                </span>
                <Icon
                  className="mt-3 text-brand-blue"
                  size={22}
                  strokeWidth={1.75}
                />
                <h3 className="mt-3 text-base font-semibold text-brand-ink">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-gray">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* PORTFOLIO 会记录什么 */}
        <section className="border-t border-brand-line bg-[#fafafa]">
          <div className="mx-auto max-w-5xl px-6 py-16">
            <h2 className="text-sm font-medium tracking-wide text-brand-gray">
              PORTFOLIO 会记录什么
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RECORDS.map(({ tag, label }) => (
                <div
                  key={tag}
                  className="flex items-center gap-3 border border-brand-line bg-white px-5 py-4"
                >
                  <span className="rounded-[4px] bg-brand-tint px-2 py-0.5 text-xs font-medium text-brand-blue">
                    {tag}
                  </span>
                  <span className="text-[15px] font-medium text-brand-ink">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-brand-line">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-2">
            <Image
              src="/omniapath-logo.png"
              alt="OMNIAPATH"
              width={860}
              height={168}
              className="h-5 w-auto"
            />
            <span className="text-sm text-brand-gray">Founder Journey</span>
          </div>
          <Link
            href="/app"
            className="text-sm text-brand-gray transition-colors hover:text-brand-ink"
          >
            Build →
          </Link>
        </div>
      </footer>
    </div>
  );
}
