"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

// 统一的全站顶部导航 —— 落地页 / 工作台 / burbur 共用,保证连贯
const NAV = [
  { href: "/", label: "首页" },
  { href: "/app", label: "Founder Journey" },
  { href: "/feed", label: "动态" },
  { href: "/path", label: "移动版" },
  { href: "/burbur", label: "burbur" },
];

export function SiteNav() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <div>
      <div className="h-1 bg-brand-blue" aria-hidden />
      <div className="border-b border-brand-line">
        <div className="mx-auto flex max-w-5xl items-center gap-6 px-6 py-3">
          <Link href="/" aria-label="OMNIAPATH home" className="flex-none">
            <Image
              src="/omniapath-logo.png"
              alt="OMNIAPATH"
              width={860}
              height={168}
              priority
              className="h-6 w-auto"
            />
          </Link>
          <nav className="flex items-center gap-5 overflow-x-auto text-sm">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`whitespace-nowrap transition-colors ${
                  isActive(n.href)
                    ? "font-medium text-brand-ink"
                    : "text-brand-gray hover:text-brand-ink"
                }`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
