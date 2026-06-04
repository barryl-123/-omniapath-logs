"use client";

import { useLang } from "@/lib/i18n";

// 页脚:小字灰色一行
export function Footer() {
  const { t } = useLang();
  return (
    <footer className="mt-auto border-t border-brand-line">
      <div className="mx-auto max-w-3xl px-5 py-5 sm:px-8">
        <p className="text-xs text-brand-gray">{t("footer")}</p>
      </div>
    </footer>
  );
}
