"use client";

import {
  useState,
  useRef,
  useEffect,
  useMemo,
  useCallback,
  type PointerEvent as RPointerEvent,
  type FormEvent,
} from "react";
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
const CENTER_PX = 78;

// 物理参数
const ROT_SPEED = 0.001; // 空闲缓慢自转(弧度/帧)
const SPRING = 0.02; // 回到阵型的弹簧力
const DRAG_SPRING = 0.5; // 跟随指针的拉力
const DAMP = 0.85; // 阻尼
const GAP = 1.0; // 碰撞间隙(%)
const PARALLAX = 9; // 视差最大倾角(deg)

function homeR(i: number) {
  return Math.min(42, 16 + 5 * Math.sqrt(i));
}
function sizeOf(i: number) {
  return Math.max(34, 50 - i * 1.3);
}

// 最近邻连线(阵型拓扑,只随数量变化)
function buildPairs(n: number): [number, number][] {
  const pos = Array.from({ length: n }, (_, i) => {
    const r = homeR(i);
    const a = i * GOLDEN;
    return { x: 50 + r * Math.cos(a), y: 50 + r * Math.sin(a) };
  });
  const pairs: [number, number][] = [];
  const seen = new Set<string>();
  pos.forEach((p, i) => {
    let best = -1;
    let bd = Infinity;
    pos.forEach((q, j) => {
      if (i === j) return;
      const d = (p.x - q.x) ** 2 + (p.y - q.y) ** 2;
      if (d < bd) {
        bd = d;
        best = j;
      }
    });
    if (best >= 0) {
      const lo = Math.min(i, best);
      const hi = Math.max(i, best);
      const k = `${lo}-${hi}`;
      if (!seen.has(k)) {
        seen.add(k);
        pairs.push([lo, hi]);
      }
    }
  });
  return pairs;
}

type SimNode = {
  name: string;
  homeA: number;
  homeR: number;
  sizePx: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  hx: number;
  hy: number;
  r: number;
  el: HTMLDivElement | null;
};
type SimLine = { a: number; b: number; key: string; el: SVGLineElement | null };
type Sim = {
  nodes: SimNode[];
  lines: SimLine[];
  rot: number;
  dragIdx: number;
  px: number;
  py: number;
  hovering: boolean;
};

export function CreationGlobe() {
  const [joined, setJoined] = useState<Builder[]>([]);
  const [name, setName] = useState("");
  const [selected, setSelected] = useState<Builder>(FEATURED);

  const orbit = useMemo(() => [...joined, ...ORBIT_SEED], [joined]);
  const total = orbit.length + 1;
  const selIdx = orbit.indexOf(selected);

  const lineDefs = useMemo(() => {
    const hub = orbit.map((_, i) => ({ a: -1, b: i, key: `h-${i}` }));
    const web = buildPairs(orbit.length).map(([a, b]) => ({
      a,
      b,
      key: `w-${a}-${b}`,
    }));
    return [...hub, ...web];
  }, [orbit]);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const d3Ref = useRef<HTMLDivElement | null>(null);
  const simRef = useRef<Sim | null>(null);
  const bubbleEls = useRef<Map<string, HTMLDivElement>>(new Map());
  const lineEls = useRef<Map<string, SVGLineElement>>(new Map());
  const rafRef = useRef(0);
  const reduceRef = useRef(false);
  const orbitRef = useRef<Builder[]>(orbit);
  const dragStart = useRef<{ sx: number; sy: number; moved: boolean } | null>(
    null,
  );
  orbitRef.current = orbit;

  const setPointerPct = useCallback((cx: number, cy: number) => {
    const r = containerRef.current?.getBoundingClientRect();
    const s = simRef.current;
    if (!r || !s) return;
    s.px = ((cx - r.left) / r.width) * 100;
    s.py = ((cy - r.top) / r.height) * 100;
  }, []);

  const onWinMove = useCallback(
    (e: PointerEvent) => {
      const ds = dragStart.current;
      if (ds && (Math.abs(e.clientX - ds.sx) > 4 || Math.abs(e.clientY - ds.sy) > 4))
        ds.moved = true;
      setPointerPct(e.clientX, e.clientY);
    },
    [setPointerPct],
  );

  const onWinUp = useCallback(() => {
    const s = simRef.current;
    const i = s ? s.dragIdx : -1;
    if (s) s.dragIdx = -1;
    window.removeEventListener("pointermove", onWinMove);
    window.removeEventListener("pointerup", onWinUp);
    if (i >= 0 && orbitRef.current[i]) setSelected(orbitRef.current[i]);
    dragStart.current = null;
  }, [onWinMove]);

  const startDrag = useCallback(
    (i: number, e: RPointerEvent<HTMLDivElement>) => {
      const s = simRef.current;
      if (!s) return;
      s.dragIdx = i;
      dragStart.current = { sx: e.clientX, sy: e.clientY, moved: false };
      setPointerPct(e.clientX, e.clientY);
      window.addEventListener("pointermove", onWinMove);
      window.addEventListener("pointerup", onWinUp);
    },
    [onWinMove, onWinUp, setPointerPct],
  );

  // 物理循环
  const frame = useCallback(() => {
    const sim = simRef.current;
    const cont = containerRef.current;
    if (sim && cont) {
      const S = cont.clientWidth || 460;
      if (!sim.hovering && !reduceRef.current) sim.rot += ROT_SPEED;
      const cR = CENTER_PX / 2 / S * 100;
      const nodes = sim.nodes;

      for (const n of nodes) {
        const a = n.homeA + sim.rot;
        n.hx = 50 + n.homeR * Math.cos(a);
        n.hy = 50 + n.homeR * Math.sin(a);
        n.r = n.sizePx / 2 / S * 100;
      }
      // 弹簧 / 拖拽
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (sim.dragIdx === i) {
          n.vx += (sim.px - n.x) * DRAG_SPRING;
          n.vy += (sim.py - n.y) * DRAG_SPRING;
        } else {
          n.vx += (n.hx - n.x) * SPRING;
          n.vy += (n.hy - n.y) * SPRING;
        }
      }
      // 碰撞排斥
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          let dx = b.x - a.x;
          let dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 0.001;
          const min = a.r + b.r + GAP;
          if (d < min) {
            const push = ((min - d) / d) * 0.5;
            dx *= push;
            dy *= push;
            a.vx -= dx;
            a.vy -= dy;
            b.vx += dx;
            b.vy += dy;
          }
        }
        // 与中心碰撞(中心固定)
        let dx = a.x - 50;
        let dy = a.y - 50;
        const d = Math.hypot(dx, dy) || 0.001;
        const min = a.r + cR + GAP;
        if (d < min) {
          const push = (min - d) / d;
          a.vx += dx * push * 0.6;
          a.vy += dy * push * 0.6;
        }
      }
      // 积分 + 写 DOM
      for (const n of nodes) {
        n.vx *= DAMP;
        n.vy *= DAMP;
        n.x += n.vx;
        n.y += n.vy;
        if (n.el) {
          n.el.style.left = `${n.x}%`;
          n.el.style.top = `${n.y}%`;
        }
      }
      // 连线跟随
      for (const ln of sim.lines) {
        const A = ln.a === -1 ? { x: 50, y: 50 } : nodes[ln.a];
        const B = nodes[ln.b];
        if (ln.el && A && B) {
          ln.el.setAttribute("x1", String(A.x));
          ln.el.setAttribute("y1", String(A.y));
          ln.el.setAttribute("x2", String(B.x));
          ln.el.setAttribute("y2", String(B.y));
        }
      }
    }
    rafRef.current = requestAnimationFrame(frame);
  }, []);

  // 启动循环 + 探测 reduced-motion
  useEffect(() => {
    reduceRef.current =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rafRef.current = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafRef.current);
  }, [frame]);

  // orbit 变化 → 重建节点(按名字保留位置,新节点从核心飞出)
  useEffect(() => {
    const prev = simRef.current?.nodes ?? [];
    const byName = new Map(prev.map((n) => [n.name, n]));
    const nodes: SimNode[] = orbit.map((b, i) => {
      const p = byName.get(b.name);
      const a = i * GOLDEN;
      return {
        name: b.name,
        homeA: a,
        homeR: homeR(i),
        sizePx: sizeOf(i),
        x: p ? p.x : 50,
        y: p ? p.y : 50,
        vx: p ? p.vx : Math.cos(a) * 0.6,
        vy: p ? p.vy : Math.sin(a) * 0.6,
        hx: 50,
        hy: 50,
        r: 0,
        el: bubbleEls.current.get(b.name) ?? null,
      };
    });
    const lines: SimLine[] = lineDefs.map((d) => ({
      a: d.a,
      b: d.b,
      key: d.key,
      el: lineEls.current.get(d.key) ?? null,
    }));
    simRef.current = {
      nodes,
      lines,
      rot: simRef.current?.rot ?? 0,
      dragIdx: -1,
      px: 50,
      py: 50,
      hovering: simRef.current?.hovering ?? false,
    };
  }, [orbit, lineDefs]);

  function onMove(e: RPointerEvent<HTMLDivElement>) {
    const s = simRef.current;
    if (s && s.dragIdx >= 0) setPointerPct(e.clientX, e.clientY);
    if (reduceRef.current) return;
    const r = containerRef.current?.getBoundingClientRect();
    if (!r || !d3Ref.current) return;
    const dx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const dy = ((e.clientY - r.top) / r.height - 0.5) * 2;
    d3Ref.current.style.transform = `rotateY(${dx * PARALLAX}deg) rotateX(${-dy * PARALLAX}deg)`;
  }
  function onEnter() {
    const s = simRef.current;
    if (s) s.hovering = true;
  }
  function onLeave() {
    const s = simRef.current;
    if (s) s.hovering = false;
    if (d3Ref.current)
      d3Ref.current.style.transform = "rotateY(0deg) rotateX(0deg)";
  }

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
          {total} 位 builder 在同一个创作地球里公开 build —— 拖动任意 bubble,
          移动鼠标地球会跟随倾斜;点一个看 ta 的公开页,输入名字找到你自己。
        </p>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1fr_340px]">
          {/* 创作地球(物理 + 3D 视差) */}
          <div
            ref={containerRef}
            onPointerMove={onMove}
            onPointerEnter={onEnter}
            onPointerLeave={onLeave}
            className="galaxy relative mx-auto aspect-square w-full max-w-[460px] touch-none select-none"
            style={{ perspective: "1000px" }}
          >
            <div ref={d3Ref} className="galaxy-3d absolute inset-0">
              {/* 核心光晕 */}
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 h-[44%] w-[44%] rounded-full bg-brand-tint blur-2xl"
                style={{ transform: "translate(-50%,-50%) translateZ(12px)" }}
              />
              {/* 轨道环 */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-[62%] w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-line" />
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-[90%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-line" />

              {/* 弹性连线网 */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                aria-hidden
              >
                {lineDefs.map((d) => {
                  const hot = d.b === selIdx || d.a === selIdx;
                  return (
                    <line
                      key={d.key}
                      ref={(el) => {
                        if (el) lineEls.current.set(d.key, el);
                      }}
                      x1="50"
                      y1="50"
                      x2="50"
                      y2="50"
                      stroke="#0046e0"
                      strokeOpacity={hot ? 0.5 : d.a === -1 ? 0.07 : 0.16}
                      strokeWidth={hot ? 0.5 : d.a === -1 ? 0.22 : 0.3}
                    />
                  );
                })}
              </svg>

              {/* 轨道 bubble(JS 定位 + 可拖拽) */}
              {orbit.map((b, i) => (
                <div
                  key={`${b.name}-${i}`}
                  ref={(el) => {
                    if (el) {
                      bubbleEls.current.set(b.name, el);
                      const nn = simRef.current?.nodes.find(
                        (x) => x.name === b.name,
                      );
                      el.style.left = `${nn ? nn.x : 50}%`;
                      el.style.top = `${nn ? nn.y : 50}%`;
                    }
                  }}
                  onPointerDown={(e) => startDrag(i, e)}
                  className="galaxy-bubble absolute -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none active:cursor-grabbing"
                >
                  <BubbleButton
                    b={b}
                    size={sizeOf(i)}
                    selected={selected === b}
                    onSelect={() => setSelected(b)}
                  />
                </div>
              ))}

              {/* 中心:Yeyang / burbur(固定 + 脉冲光环 + 景深) */}
              <div
                className="absolute left-1/2 top-1/2"
                style={{ transform: "translate(-50%,-50%) translateZ(40px)" }}
              >
                <span className="pointer-events-none absolute left-1/2 top-1/2 h-[88px] w-[88px] -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-brand-blue/15" />
                <BubbleButton
                  b={FEATURED}
                  size={CENTER_PX}
                  center
                  selected={selected.name === FEATURED.name}
                  onSelect={() => setSelected(FEATURED)}
                />
              </div>
            </div>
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
          可拖动 bubble、鼠标悬停地球倾斜。原型演示:真实登录 + 持久化在 Phase
          2(Supabase)。
        </p>
      </div>
    </section>
  );
}

function BubbleButton({
  b,
  size,
  selected,
  center,
  onSelect,
}: {
  b: Builder;
  size: number;
  selected: boolean;
  center?: boolean;
  onSelect: () => void;
}) {
  const labelAlways = center || b.you || selected;
  return (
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
