import { Mail } from "lucide-react";

// 家长周报:邮件样式卡片(纯静态展示)
export function ParentDigest() {
  return (
    <div className="mx-auto max-w-2xl border border-brand-line">
      {/* 邮件头 */}
      <div className="flex items-center gap-2 border-b border-brand-line px-5 py-3">
        <Mail size={16} strokeWidth={1.75} className="flex-none text-brand-gray" />
        <span className="text-sm text-brand-gray">主题</span>
        <span className="text-sm font-medium text-brand-ink">
          翻篇 · 第 1 周成长周报 — 林子睿
        </span>
      </div>

      {/* 正文 */}
      <div className="px-5 py-6 sm:px-8">
        <p className="text-[15px] text-brand-ink">林子睿家长,您好:</p>

        <p className="mt-4 text-[15px] leading-relaxed text-brand-ink">
          本周子睿启动了他的第一个项目「翻篇」——一个校园二手教材流转的尝试。
        </p>

        <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-brand-ink">
          {[
            "他没有一上来就做产品,而是先访谈了 12 位同学,确认了需求。",
            "第一笔交易没成时,他用两天把问题改成了分档定价。",
            "本周完成第一笔付费交易(¥45),累计 8 笔、6 位复购用户。",
          ].map((line) => (
            <li key={line} className="flex gap-2">
              <span className="text-brand-gray">·</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>

        <p className="mt-5 text-[15px] font-medium text-brand-ink">
          本周一句话:他学会了“先问再做”。
        </p>

        <div className="mt-5 border-l-2 border-brand-line bg-[#fafafa] px-4 py-3">
          <p className="text-sm font-medium text-brand-gray">教育视角</p>
          <p className="mt-1.5 text-[15px] leading-relaxed text-brand-ink">
            比起这 ¥320,更值得记住的是子睿面对拒绝时的反应——他把它当成数据,而不是打击。这种习惯,会一直陪着他。
          </p>
        </div>

        <p className="mt-6 border-t border-brand-line pt-4 text-[13px] text-brand-gray">
          本周报由 OMNIAPATH 基于子睿的真实记录自动生成 · 人工复核后发送
        </p>
      </div>
    </div>
  );
}
