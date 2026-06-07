"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "@/lib/i18n";

// 统一的全站顶部导航 —— 各页共用,保证连贯
const NAV = [
  { href: "/", key: "nav_home" },
  { href: "/app", key: "nav_journey" },
  { href: "/feed", key: "nav_feed" },
  { href: "/path", key: "nav_mobile" },
  { href: "/burbur", key: "nav_burbur" },
];

export function SiteNav() {
  const pathname = usePathname();
  const { t } = useLang();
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
                {t(n.key)}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
