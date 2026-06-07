"use client";

import {
  useState,
  useRef,
  useEffect,
  useMemo,
  useCallback,
  type PointerEvent as RPointerEvent,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { ArrowRight, ArrowUpRight, Camera } from "lucide-react";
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
// 把底色推向白(p>0)或黑(p<0),用于球体明暗
function shade(hex: string, p: number) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255;
  let g = (n >> 8) & 255;
  let b = n & 255;
  const t = p < 0 ? 0 : 255;
  const a = Math.abs(p);
  r = Math.round((t - r) * a + r);
  g = Math.round((t - g) * a + g);
  b = Math.round((t - b) * a + b);
  return `rgb(${r},${g},${b})`;
}
// 立体球背景(有照片用照片,否则径向渐变)
function sphereBg(base: string, photo?: string) {
  if (photo) return `url(${photo})`;
  return `radial-gradient(circle at 30% 27%, ${shade(base, 0.5)}, ${base} 52%, ${shade(base, -0.32)} 100%)`;
}
const SPHERE_SHADOW =
  "0 10px 22px -8px rgba(10,10,14,.5), inset -3px -5px 10px rgba(0,0,0,.28), inset 3px 4px 9px rgba(255,255,255,.32)";

const GOLDEN = 2.39996; // 黄金角 → 螺旋星系分布
const CENTER_PX = 78;

// 物理参数
const DRIFT_SPEED = 0.024; // 全局时间步进(每个球用自己的相位/频率独立漂移)
const SPRING = 0.02;
const DRAG_SPRING = 0.5;
const DAMP = 0.85;
const GAP = 1.0;
const PARALLAX = 9;

function homeR(i: number) {
  return Math.min(42, 16 + 5 * Math.sqrt(i));
}
function sizeOf(i: number) {
  return Math.max(34, 50 - i * 1.3);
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
  bx: number; // 固定基位(home)
  by: number;
  ax: number; // 漂移幅度
  ay: number;
  fx: number; // 漂移频率
  fy: number;
  ph1: number; // 漂移相位
  ph2: number;
  r: number;
  el: HTMLDivElement | null;
};
type SimLine = { a: number; b: number; key: string; el: SVGLineElement | null };
type Sim = {
  nodes: SimNode[];
  lines: SimLine[];
  t: number;
  dragIdx: number;
  px: number;
  py: number;
  hovering: boolean;
};

export function CreationGlobe() {
  const [joined, setJoined] = useState<Builder[]>([]);
  const [name, setName] = useState("");
  const [selected, setSelected] = useState<Builder>(FEATURED);
  const [photos, setPhotos] = useState<Record<string, string>>({});

  const orbit = useMemo(() => [...joined, ...ORBIT_SEED], [joined]);
  const total = orbit.length + 1;
  const selIdx = orbit.indexOf(selected);

  // 只保留极淡的中枢线(中心 → 每个 bubble)
  const lineDefs = useMemo(
    () => orbit.map((_, i) => ({ a: -1, b: i, key: `h-${i}` })),
    [orbit],
  );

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

  function uploadPhoto(builderName: string, file: File) {
    setPhotos((p) => ({ ...p, [builderName]: URL.createObjectURL(file) }));
  }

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
      if (
        ds &&
        (Math.abs(e.clientX - ds.sx) > 4 || Math.abs(e.clientY - ds.sy) > 4)
      )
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
      if (!sim.hovering && !reduceRef.current) sim.t += DRIFT_SPEED;
      const cR = (CENTER_PX / 2 / S) * 100;
      const nodes = sim.nodes;

      for (const n of nodes) {
        // 每个球绕自己固定位独立漂移(各自相位/频率/幅度)→ 看着各动各的,不是一起动
        n.hx = n.bx + n.ax * Math.sin(sim.t * n.fx + n.ph1);
        n.hy = n.by + n.ay * Math.sin(sim.t * n.fy + n.ph2);
        n.r = (n.sizePx / 2 / S) * 100;
      }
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
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          let dx = b.x - a.x;
          let dy = b.y - a.y;
          let d = Math.hypot(dx, dy);
          const min = a.r + b.r + GAP;
          if (d < min) {
            if (d < 0.001) {
              dx = 0.1 + i * 0.01;
              dy = 0.1 - j * 0.01;
              d = Math.hypot(dx, dy);
            }
            const f = Math.min((min - d) / d, 1.2) * 0.5; // 限幅,防发散
            const ox = dx * f;
            const oy = dy * f;
            a.vx -= ox;
            a.vy -= oy;
            b.vx += ox;
            b.vy += oy;
          }
        }
        const dx = a.x - 50;
        const dy = a.y - 50;
        const d = Math.hypot(dx, dy) || 0.001;
        const min = a.r + cR + GAP;
        if (d < min) {
          const f = Math.min((min - d) / d, 1.2) * 0.6;
          a.vx += dx * f;
          a.vy += dy * f;
        }
      }
      for (const n of nodes) {
        // 限幅:速度 / 位置都封顶,杜绝爆飞
        n.vx = Math.max(-6, Math.min(6, n.vx * DAMP));
        n.vy = Math.max(-6, Math.min(6, n.vy * DAMP));
        n.x = Math.max(-12, Math.min(112, n.x + n.vx));
        n.y = Math.max(-12, Math.min(112, n.y + n.vy));
        if (n.el) {
          n.el.style.left = `${n.x}%`;
          n.el.style.top = `${n.y}%`;
        }
      }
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
    const isFirst = prev.length === 0;
    const nodes: SimNode[] = orbit.map((b, i) => {
      const p = byName.get(b.name);
      const a = i * GOLDEN;
      const r = homeR(i);
      const homeX = 50 + r * Math.cos(a);
      const homeY = 50 + r * Math.sin(a);
      return {
        name: b.name,
        homeA: a,
        homeR: r,
        sizePx: sizeOf(i),
        // 首次:直接落在阵型上(稳定);之后加入的新人:从核心飞出
        x: p ? p.x : isFirst ? homeX : 50,
        y: p ? p.y : isFirst ? homeY : 50,
        vx: p ? p.vx : 0,
        vy: p ? p.vy : 0,
        hx: homeX,
        hy: homeY,
        bx: homeX,
        by: homeY,
        // 每个球各自的漂移参数(保留已有的,避免加入新人时全体重置)
        ax: p ? p.ax : 2 + Math.random() * 2.4,
        ay: p ? p.ay : 2 + Math.random() * 2.4,
        fx: p ? p.fx : 0.4 + Math.random() * 0.8,
        fy: p ? p.fy : 0.4 + Math.random() * 0.8,
        ph1: p ? p.ph1 : Math.random() * Math.PI * 2,
        ph2: p ? p.ph2 : Math.random() * Math.PI * 2,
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
      t: simRef.current?.t ?? 0,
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
          {total} 位 builder 在同一个创作地球里公开 build —— 每个人都是一颗星球。
          拖动任意 bubble,移动鼠标地球会倾斜;点一个看 ta 的公开页。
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

              {/* 极淡中枢线 */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                aria-hidden
              >
                {lineDefs.map((d) => {
                  const hot = d.b === selIdx;
                  const a = d.b * GOLDEN;
                  const rr = homeR(d.b);
                  return (
                    <line
                      key={d.key}
                      ref={(el) => {
                        if (el) lineEls.current.set(d.key, el);
                      }}
                      x1="50"
                      y1="50"
                      x2={50 + rr * Math.cos(a)}
                      y2={50 + rr * Math.sin(a)}
                      stroke="#0046e0"
                      strokeOpacity={hot ? 0.45 : 0.05}
                      strokeWidth={hot ? 0.45 : 0.16}
                    />
                  );
                })}
              </svg>

              {/* 轨道星球(JS 定位 + 可拖拽) */}
              {orbit.map((b, i) => (
                <div
                  key={`${b.name}-${i}`}
                  ref={(el) => {
                    if (el) {
                      bubbleEls.current.set(b.name, el);
                      const nn = simRef.current?.nodes.find(
                        (x) => x.name === b.name,
                      );
                      const a = i * GOLDEN;
                      const rr = homeR(i);
                      // 首帧/不可见时也落在阵型上(rAF 只管动效)
                      el.style.left = `${nn ? nn.x : 50 + rr * Math.cos(a)}%`;
                      el.style.top = `${nn ? nn.y : 50 + rr * Math.sin(a)}%`;
                    }
                  }}
                  onPointerDown={(e) => startDrag(i, e)}
                  className="galaxy-bubble absolute -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none active:cursor-grabbing"
                >
                  <Sphere
                    b={b}
                    size={sizeOf(i)}
                    selected={selected === b}
                    photo={photos[b.name]}
                    onSelect={() => setSelected(b)}
                  />
                </div>
              ))}

              {/* 中心:Yeyang / burbur(固定 + 脉冲光环 + 景深) */}
              <div
                className="absolute left-1/2 top-1/2"
                style={{ transform: "translate(-50%,-50%) translateZ(40px)" }}
              >
                <span className="pointer-events-none absolute left-1/2 top-1/2 h-[92px] w-[92px] -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-brand-blue/15" />
                <Sphere
                  b={FEATURED}
                  size={CENTER_PX}
                  center
                  selected={selected.name === FEATURED.name}
                  photo={photos[FEATURED.name]}
                  onSelect={() => setSelected(FEATURED)}
                />
              </div>
            </div>
          </div>

          {/* 公开页直接嵌在首页(头像可上传照片) */}
          <PublicEmbed
            b={selected}
            photo={photos[selected.name]}
            onUploadPhoto={uploadPhoto}
          />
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
            className="tap inline-flex flex-none items-center gap-1.5 bg-brand-blue px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-blue-light disabled:cursor-not-allowed disabled:opacity-40"
          >
            找到我
            <ArrowRight size={16} strokeWidth={2} />
          </button>
        </form>
        <p className="mt-2 text-xs text-brand-gray">
          拖动星球、鼠标悬停地球倾斜;点右侧卡片头像上传你的照片。原型演示:真实登录
          + 持久化在 Phase 2(Supabase)。
        </p>
      </div>
    </section>
  );
}

function Sphere({
  b,
  size,
  selected,
  center,
  photo,
  onSelect,
}: {
  b: Builder;
  size: number;
  selected: boolean;
  center?: boolean;
  photo?: string;
  onSelect: () => void;
}) {
  const labelAlways = center || b.you || selected;
  const base = colorOf(b.name);
  return (
    <button
      type="button"
      onClick={onSelect}
      title={`${b.name} · ${b.project}`}
      className={`group relative flex items-center justify-center rounded-full font-bold text-white transition-transform duration-200 hover:z-10 hover:scale-110 focus:outline-none ${
        selected ? "outline outline-2 outline-offset-2 outline-brand-blue" : ""
      }`}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.34,
        backgroundColor: base,
        backgroundImage: sphereBg(base, photo),
        backgroundSize: "cover",
        backgroundPosition: "center",
        boxShadow: SPHERE_SHADOW,
      }}
    >
      {!photo && initial(b.name)}
      {/* 高光 */}
      <span
        aria-hidden
        className="pointer-events-none absolute rounded-full"
        style={{
          left: "15%",
          top: "12%",
          width: "32%",
          height: "32%",
          background:
            "radial-gradient(circle at 38% 38%, rgba(255,255,255,.9), rgba(255,255,255,0) 72%)",
        }}
      />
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

function PublicEmbed({
  b,
  photo,
  onUploadPhoto,
}: {
  b: Builder;
  photo?: string;
  onUploadPhoto: (name: string, file: File) => void;
}) {
  const isYeyang = b.name === "Yeyang";
  const base = colorOf(b.name);

  function onFile(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (f) onUploadPhoto(b.name, f);
    e.target.value = "";
  }

  return (
    <div className="border border-brand-line bg-white p-5">
      <div className="flex items-center gap-3">
        {/* 头像 = 上传照片入口 */}
        <label
          title="上传照片"
          className="group relative flex h-12 w-12 flex-none cursor-pointer items-center justify-center overflow-hidden rounded-full text-base font-bold text-white"
          style={{
            backgroundColor: base,
            backgroundImage: sphereBg(base, photo),
            backgroundSize: "cover",
            backgroundPosition: "center",
            boxShadow:
              "inset -2px -3px 7px rgba(0,0,0,.28), inset 2px 3px 6px rgba(255,255,255,.3)",
          }}
        >
          {!photo && initial(b.name)}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={onFile}
          />
          <span className="absolute inset-0 hidden items-center justify-center bg-black/40 group-hover:flex">
            <Camera size={15} strokeWidth={2} className="text-white" />
          </span>
        </label>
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
              ? "这是你的位置。点头像上传照片,开始记录,你的公开页就会在这里长出来。"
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
