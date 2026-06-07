"use client";

import Image from "next/image";
import Link from "next/link";
import { SiteNav } from "./SiteNav";
import { CreationGlobe } from "./CreationGlobe";
import { useLang } from "@/lib/i18n";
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
  { n: "01", icon: BookOpen, tk: "lp_loop1_t", dk: "lp_loop1_d" },
  { n: "02", icon: Sparkles, tk: "lp_loop2_t", dk: "lp_loop2_d" },
  { n: "03", icon: TrendingUp, tk: "lp_loop3_t", dk: "lp_loop3_d" },
  { n: "04", icon: Users, tk: "lp_loop4_t", dk: "lp_loop4_d" },
];

const RECORDS = [
  { tag: "interview", k: "lp_rec_interview" },
  { tag: "prototype", k: "lp_rec_prototype" },
  { tag: "feedback", k: "lp_rec_feedback" },
  { tag: "decision", k: "lp_rec_decision" },
  { tag: "reflection", k: "lp_rec_reflection" },
  { tag: "timeline", k: "lp_rec_timeline" },
];

export function Landing() {
  const { t } = useLang();
  return (
    <div className="flex min-h-screen flex-col">
      <SiteNav />

      <main className="flex-1">
        {/* hero */}
        <section className="mx-auto max-w-5xl px-6 pt-20 pb-16">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-tint px-3 py-1 text-sm font-medium text-brand-blue">
            <Tent size={15} strokeWidth={1.75} />
            {t("lp_badge")}
          </span>

          <h1 className="mt-6 text-5xl font-bold leading-[1.15] tracking-tight text-brand-ink sm:text-6xl">
            {t("lp_hero1")}
            <br />
            <span className="text-brand-blue italic">{t("lp_hero2")}</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-brand-gray">
            {t("lp_sub")}
          </p>

          <Link
            href="/app"
            className="tap mt-8 inline-flex items-center gap-2 bg-brand-blue px-6 py-3 text-base font-medium text-white transition-colors hover:bg-brand-blue-light"
          >
            {t("lp_cta")}
            <ArrowRight size={18} strokeWidth={2} />
          </Link>
        </section>

        {/* 创作地球 + 公开页嵌入 */}
        <CreationGlobe />

        {/* 核心闭环 */}
        <section className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="text-sm font-medium text-brand-gray">
            {t("lp_loop_title")}
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LOOP.map(({ n, icon: Icon, tk, dk }) => (
              <div key={n} className="rounded-lg border border-brand-line p-5">
                <span className="text-xs font-medium tabular-nums text-brand-gray">
                  {n}
                </span>
                <Icon
                  className="mt-3 text-brand-blue"
                  size={22}
                  strokeWidth={1.75}
                />
                <h3 className="mt-3 text-base font-semibold text-brand-ink">
                  {t(tk)}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-gray">
                  {t(dk)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* PORTFOLIO 会记录什么 */}
        <section className="border-t border-brand-line bg-[#fafafa]">
          <div className="mx-auto max-w-5xl px-6 py-16">
            <h2 className="text-sm font-medium tracking-wide text-brand-gray">
              {t("lp_records_title")}
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RECORDS.map(({ tag, k }) => (
                <div
                  key={tag}
                  className="flex items-center gap-3 rounded-lg border border-brand-line bg-white px-5 py-4"
                >
                  <span className="rounded-[4px] bg-brand-tint px-2 py-0.5 text-xs font-medium text-brand-blue">
                    {tag}
                  </span>
                  <span className="text-[15px] font-medium text-brand-ink">
                    {t(k)}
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
