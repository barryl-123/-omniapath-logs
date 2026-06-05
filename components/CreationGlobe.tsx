"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { project, seedEntries } from "@/data/seed";

type Builder = { name: string; project: string; you?: boolean };

const FEATURED: Builder = { name: "Yeyang", project: "burbur" };

const ORBIT_SEED: Builder[] = [
  { name: "林子睿", project: "翻篇" },
  { name: "陈一帆", project: "跑腿铃" },
  { name: "Olivia", project: "ClassLoop" },
  { name: "王梓萱", project: "校园零食盒" },
  { name: "Leo", project: "CampusSwap" },
  { name: "周乐", project: "习惯打卡" },
  { name: "Mia", project: "PetConnect" },
  { name: "张睿", project: "二手球鞋" },
  { name: "Kevin", project: "StudyBuddy" },
  { name: "小满", project: "手作小铺" },
  { name: "阿哲", project: "球队管理" },
  { name: "Nina", project: "FitDaily" },
  { name: "陈思", project: "拼车顺路" },
];

const COLORS = [
  "#0046E0",
  "#4A9EFF",
  "#7C5CFC",
  "#E0568A",
  "#16B8A6",
  "#F59E0B",
  "#22A06B",
  "#6366F1",
  "#EC4899",
  "#0EA5E9",
];

function colorOf(name: string) {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return COLORS[h % COLORS.length];
}
function initial(name: string) {
  return (Array.from(name)[0] || "?").toUpperCase();
}

const GOLDEN = 2.39996; // 黄金角 → 螺旋星系分布
function orbitPos(i: number) {
  const r = Math.min(42, 16 + 5 * Math.sqrt(i)); // % 距中心
  const a = i * GOLDEN;
  return { left: 50 + r * Math.cos(a), top: 50 + r * Math.sin(a) };
}

export function CreationGlobe() {
  const [joined, setJoined] = useState<Builder[]>([]);
  const [name, setName] = useState("");
  const [selected, setSelected] = useState<Builder>(FEATURED);

  const orbit = [...joined, ...ORBIT_SEED];
  const total = orbit.length + 1;

  function join(e: FormEvent) {
    e.preventDefault();
    const n = name.trim();
    if (!n) return;
    const me: Builder = { name: n, project: "我的项目", you: true };
    setJoined((p) => [me, ...p]);
    setSelected(me);
    setName("");
  }

  return (
    <section className="border-y border-brand-line bg-[#fafbff]">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22A06B] opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#22A06B]" />
          </span>
          <h2 className="text-xl font-bold text-brand-ink">
            创作地球 · Build in Public
          </h2>
        </div>
        <p className="mt-2 text-[15px] text-brand-gray">
          {total} 位 builder 在同一个创作地球里公开 build —— 点一个 bubble 看
          ta 的公开页,输入名字找到你自己。
        </p>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1fr_340px]">
          {/* 创作地球 */}
          <div className="relative mx-auto aspect-square w-full max-w-[460px]">
            {/* 轨道环 */}
            <div className="absolute left-1/2 top-1/2 h-[62%] w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-line" />
            <div className="absolute left-1/2 top-1/2 h-[90%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-line" />

            {/* 连接线(以 Yeyang 为中枢) */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              aria-hidden
            >
              {orbit.map((b, i) => {
                const p = orbitPos(i);
                return (
                  <line
                    key={`${b.name}-${i}`}
                    x1="50"
                    y1="50"
                    x2={p.left}
                    y2={p.top}
                    stroke="#0046e0"
                    strokeOpacity="0.12"
                    strokeWidth="0.3"
                  />
                );
              })}
            </svg>

            {/* 中心:Yeyang / burbur */}
            <BubbleNode
              b={FEATURED}
              size={78}
              left={50}
              top={50}
              delay={0}
              center
              selected={selected.name === FEATURED.name}
              onSelect={() => setSelected(FEATURED)}
            />

            {/* 轨道上的 builder */}
            {orbit.map((b, i) => {
              const p = orbitPos(i);
              const size = Math.max(34, 50 - i * 1.3);
              return (
                <BubbleNode
                  key={`${b.name}-${i}`}
                  b={b}
                  size={size}
                  left={p.left}
                  top={p.top}
                  delay={(i % 6) * 0.4}
                  selected={selected === b}
                  onSelect={() => setSelected(b)}
                />
              );
            })}
          </div>

          {/* 公开页直接嵌在首页 */}
          <PublicEmbed b={selected} />
        </div>

        <form onSubmit={join} className="mt-8 flex max-w-md items-center gap-2">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="输入你的名字,落到创作地球上"
            className="min-w-0 flex-1 border border-brand-line bg-white px-3 py-2.5 text-[15px] text-brand-ink placeholder:text-brand-gray focus:border-brand-blue focus:outline-none"
          />
          <button
            type="submit"
            disabled={!name.trim()}
            className="inline-flex flex-none items-center gap-1.5 bg-brand-blue px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-blue-light disabled:cursor-not-allowed disabled:opacity-40"
          >
            找到我
            <ArrowRight size={16} strokeWidth={2} />
          </button>
        </form>
        <p className="mt-2 text-xs text-brand-gray">
          原型演示:真实登录 + 持久化在 Phase 2(Supabase)。
        </p>
      </div>
    </section>
  );
}

function BubbleNode({
  b,
  size,
  left,
  top,
  delay,
  selected,
  center,
  onSelect,
}: {
  b: Builder;
  size: number;
  left: number;
  top: number;
  delay: number;
  selected: boolean;
  center?: boolean;
  onSelect: () => void;
}) {
  const labelAlways = center || b.you || selected;
  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${left}%`, top: `${top}%` }}
    >
      <div style={{ animation: `bobble ${center ? 6 : 4.5}s ease-in-out ${delay}s infinite` }}>
        <button
          type="button"
          onClick={onSelect}
          title={`${b.name} · ${b.project}`}
          className={`group relative flex items-center justify-center rounded-full font-bold text-white shadow-md transition-transform duration-200 hover:z-10 hover:scale-110 focus:outline-none ${
            selected ? "ring-2 ring-brand-blue ring-offset-2" : ""
          }`}
          style={{
            width: size,
            height: size,
            backgroundColor: colorOf(b.name),
            fontSize: size * 0.34,
          }}
        >
          {initial(b.name)}
          <span
            className={`pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-medium text-brand-ink transition-opacity ${
              labelAlways ? "opacity-100" : "opacity-0 group-hover:opacity-100"
            }`}
          >
            {b.you ? "你" : b.name}
          </span>
        </button>
      </div>
    </div>
  );
}

function PublicEmbed({ b }: { b: Builder }) {
  const isYeyang = b.name === "Yeyang";
  return (
    <div className="border border-brand-line bg-white p-5">
      <div className="flex items-center gap-3">
        <div
          className="flex h-11 w-11 flex-none items-center justify-center rounded-full text-base font-bold text-white"
          style={{ backgroundColor: colorOf(b.name) }}
        >
          {initial(b.name)}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-brand-ink">
            {b.you ? "你" : b.name}
          </p>
          <p className="truncate text-xs text-brand-gray">
            正在公开 build · {b.project}
          </p>
        </div>
        <span className="ml-auto inline-flex flex-none items-center rounded-full bg-brand-tint px-2 py-0.5 text-[11px] font-medium text-brand-blue">
          公开页
        </span>
      </div>

      {isYeyang ? (
        <>
          <p className="mt-4 text-[15px] font-semibold text-brand-ink">
            {project.name}
          </p>
          <p className="mt-1 text-[13px] leading-relaxed text-brand-gray">
            {project.tagline}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.outcomes.slice(0, 3).map((o) => (
              <span
                key={o}
                className="rounded-[4px] bg-brand-tint px-2 py-0.5 text-[11px] font-medium text-brand-blue"
              >
                {o}
              </span>
            ))}
          </div>
          <div className="mt-4 space-y-2 border-t border-brand-line pt-3">
            {seedEntries.slice(0, 3).map((e) => (
              <p key={e.id} className="text-[13px] leading-relaxed">
                <span className="font-medium text-brand-ink">{e.day}</span>
                <span className="text-brand-gray">
                  {" · "}
                  {e.text.length > 38 ? `${e.text.slice(0, 38)}…` : e.text}
                </span>
              </p>
            ))}
          </div>
          <a
            href="/app"
            className="mt-4 inline-flex items-center gap-1 text-[13px] font-medium text-brand-blue transition-colors hover:text-brand-blue-light"
          >
            打开完整公开页
            <ArrowUpRight size={13} strokeWidth={2} />
          </a>
        </>
      ) : (
        <>
          <p className="mt-4 text-[13px] leading-relaxed text-brand-gray">
            {b.you
              ? "这是你的位置。开始记录,你的公开页就会在这里长出来。"
              : `${b.name} 正在 build「${b.project}」。`}
          </p>
          <p className="mt-2 text-[12px] text-brand-gray">
            (demo · 公开页占位;真实数据在 Phase 2 接入)
          </p>
          <a
            href="/app"
            className="mt-4 inline-flex items-center gap-1 text-[13px] font-medium text-brand-blue transition-colors hover:text-brand-blue-light"
          >
            去工作台 build
            <ArrowUpRight size={13} strokeWidth={2} />
          </a>
        </>
      )}
    </div>
  );
}
