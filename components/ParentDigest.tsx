"use client";

import { Mail } from "lucide-react";
import { GenerateBar } from "./GenerateBar";
import { Reveal } from "./Reveal";
import { useLang } from "@/lib/i18n";
import type { DigestContent } from "@/data/types";

// 家长周报(output):由 AI 从录入生成,邮件样式卡片。
export function ParentDigest({
  digest,
  onRegenerate,
}: {
  digest: DigestContent;
  onRegenerate: () => void;
}) {
  const { t } = useLang();
  return (
    <div>
      <GenerateBar onRegenerate={onRegenerate} />

      <Reveal className="mx-auto block max-w-2xl">
        <div className="overflow-hidden rounded-lg border border-brand-line">
        <div className="flex items-center gap-2 border-b border-brand-line px-5 py-3">
          <Mail
            size={16}
            strokeWidth={1.75}
            className="flex-none text-brand-gray"
          />
          <span className="text-sm text-brand-gray">{t("digest_subject")}</span>
          <span className="text-sm font-medium text-brand-ink">
            {digest.subject}
          </span>
        </div>

        <div className="px-5 py-6 sm:px-8">
          <p className="text-[15px] text-brand-ink">{digest.greeting}</p>

          <p className="mt-4 text-[15px] leading-relaxed text-brand-ink">
            {digest.intro}
          </p>

          <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-brand-ink">
            {digest.bullets.map((line) => (
              <li key={line} className="flex gap-2">
                <span className="text-brand-gray">·</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>

          <p className="mt-5 text-[15px] font-medium text-brand-ink">
            {t("digest_oneliner")}
            {digest.oneLiner}
          </p>

          <div className="mt-5 border-l-2 border-brand-line bg-[#fafafa] px-4 py-3">
            <p className="text-sm font-medium text-brand-gray">
              {t("digest_edu")}
            </p>
            <p className="mt-1.5 text-[15px] leading-relaxed text-brand-ink">
              {digest.eduPerspective}
            </p>
          </div>

          <p className="mt-6 border-t border-brand-line pt-4 text-[13px] text-brand-gray">
            {digest.footer}
          </p>
        </div>
      </div>
      </Reveal>
    </div>
  );
}
