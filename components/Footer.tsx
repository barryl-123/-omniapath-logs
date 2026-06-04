// 页脚:小字灰色一行
export function Footer() {
  return (
    <footer className="mt-auto border-t border-brand-line">
      <div className="mx-auto max-w-3xl px-5 py-5 sm:px-8">
        <p className="text-xs text-brand-gray">
          原型 · 数据为示例 · 生产环境:Next.js + Supabase + Vercel
        </p>
      </div>
    </footer>
  );
}
