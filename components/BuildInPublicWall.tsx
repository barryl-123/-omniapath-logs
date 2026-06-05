"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

type Builder = { name: string; project: string; you?: boolean };

// 演示用的 builder 墙(真实登录 = Phase 2 / Supabase)
const SEED: Builder[] = [
  { name: "Yeyang", project: "burbur" },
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

// 头像配色(Gen-Z 多彩 —— 仅用于头像 bubble,正文仍守品牌色)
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
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return COLORS[h % COLORS.length];
}
function initial(name: string) {
  return (Array.from(name)[0] || "?").toUpperCase();
}

function Bubble({ b }: { b: Builder }) {
  return (
    <div
      className="group flex w-16 flex-none flex-col items-center gap-1.5"
      title={`${b.name} · ${b.project}`}
    >
      <div
        className={`flex h-14 w-14 items-center justify-center rounded-full text-lg font-bold text-white shadow-sm transition-all duration-200 group-hover:-translate-y-1 group-hover:scale-110 ${
          b.you ? "ring-2 ring-brand-blue ring-offset-2" : ""
        }`}
        style={{ backgroundColor: colorOf(b.name) }}
      >
        {initial(b.name)}
      </div>
      <span className="max-w-[64px] truncate text-xs font-medium text-brand-ink">
        {b.you ? "你" : b.name}
      </span>
      <span className="max-w-[72px] truncate text-[11px] text-brand-gray opacity-0 transition-opacity group-hover:opacity-100">
        {b.project}
      </span>
    </div>
  );
}

export function BuildInPublicWall() {
  const [joined, setJoined] = useState<Builder[]>([]);
  const [name, setName] = useState("");

  const all = [...joined, ...SEED];

  function join(e: FormEvent) {
    e.preventDefault();
    const n = name.trim();
    if (!n) return;
    setJoined((p) => [{ name: n, project: "我的项目", you: true }, ...p]);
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
            Build in Public · 一起公开成长
          </h2>
        </div>
        <p className="mt-2 text-[15px] text-brand-gray">
          {all.length} 位 builder 正在公开 build —— 登录就有你自己的头像 bubble。
        </p>

        <div className="mt-8 flex flex-wrap gap-x-5 gap-y-7">
          {all.map((b, i) => (
            <Bubble key={`${b.name}-${i}`} b={b} />
          ))}
        </div>

        <form onSubmit={join} className="mt-10 flex max-w-md items-center gap-2">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="输入你的名字,加入这面墙"
            className="min-w-0 flex-1 border border-brand-line bg-white px-3 py-2.5 text-[15px] text-brand-ink placeholder:text-brand-gray focus:border-brand-blue focus:outline-none"
          />
          <button
            type="submit"
            disabled={!name.trim()}
            className="inline-flex flex-none items-center gap-1.5 bg-brand-blue px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-blue-light disabled:cursor-not-allowed disabled:opacity-40"
          >
            加入
            <ArrowRight size={16} strokeWidth={2} />
          </button>
        </form>
        <p className="mt-2 text-xs text-brand-gray">
          原型演示:输入名字即可生成头像 bubble;真实登录(Supabase)在 Phase 2。
        </p>
      </div>
    </section>
  );
}
