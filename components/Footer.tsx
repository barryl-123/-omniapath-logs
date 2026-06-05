"use client";

import Image from "next/image";
import { useLang } from "@/lib/i18n";

// 页脚:OMNIAPATH 品牌(logo + tagline)+ 原型说明
export function Footer() {
  const { t } = useLang();
  return (
    <footer className="mt-auto border-t border-brand-line">
      <div className="mx-auto max-w-3xl px-5 py-6 sm:px-8">
        <div className="flex items-center gap-2.5">
          <Image
            src="/omniapath-logo.png"
            alt="OMNIAPATH"
            width={860}
            height={168}
            className="h-5 w-auto"
          />
          <span className="text-sm font-medium text-brand-ink">
            From First Idea to First Customer
          </span>
        </div>
        <p className="mt-2.5 text-xs text-brand-gray">{t("footer")}</p>
      </div>
    </footer>
  );
}
