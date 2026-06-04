import { Mail } from "lucide-react";
import type { DigestContent } from "@/data/reports";

// 家长周报:邮件样式卡片(本版静态占位)。无内容时显示空状态。
export function ParentDigest({
  digest,
}: {
  digest: DigestContent | null;
  studentName: string;
}) {
  if (!digest) {
    return (
      <p className="text-sm leading-relaxed text-brand-gray">
        本周还没有可生成的周报。
      </p>
    );
  }

  return (
    <div className="mx-auto max-w-2xl border border-brand-line">
      {/* 邮件头 */}
      <div className="flex items-center gap-2 border-b border-brand-line px-5 py-3">
        <Mail
          size={16}
          strokeWidth={1.75}
          className="flex-none text-brand-gray"
        />
        <span className="text-sm text-brand-gray">主题</span>
        <span className="text-sm font-medium text-brand-ink">
          {digest.subject}
        </span>
      </div>

      {/* 正文 */}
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
          本周一句话:{digest.oneLiner}
        </p>

        <div className="mt-5 border-l-2 border-brand-line bg-[#fafafa] px-4 py-3">
          <p className="text-sm font-medium text-brand-gray">教育视角</p>
          <p className="mt-1.5 text-[15px] leading-relaxed text-brand-ink">
            {digest.eduPerspective}
          </p>
        </div>

        <p className="mt-6 border-t border-brand-line pt-4 text-[13px] text-brand-gray">
          {digest.footer}
        </p>
      </div>
    </div>
  );
}
