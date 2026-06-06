"use client";

import { useEffect, useState } from "react";

// 数字跳动(0 → value)。健壮:默认就是终值;有动效时重置为 0 再 rAF 递增;
// rAF 被节流(隐藏标签页)时用 setTimeout 兜底落到终值。reduced-motion 直接显示终值。
export function CountUp({
  value,
  duration = 700,
  className = "",
}: {
  value: number;
  duration?: number;
  className?: string;
}) {
  const [n, setN] = useState(value);

  useEffect(() => {
    if (typeof window === "undefined") {
      setN(value);
      return;
    }
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) {
      setN(value);
      return;
    }
    setN(0);
    let raf = 0;
    let start = 0;
    const safety = setTimeout(() => setN(value), duration + 150);
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setN(Math.round(value * p));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(safety);
    };
  }, [value, duration]);

  return <span className={className}>{n}</span>;
}
