import { LoginForm } from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5 py-12">
      <div className="w-full max-w-sm">
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-bold tracking-tight text-brand-blue">
            OMNIAPATH
          </span>
          <span className="text-sm text-brand-gray">Logs · 成长记录</span>
        </div>

        <h1 className="mt-7 text-xl font-semibold text-brand-ink">登录</h1>
        <p className="mt-1.5 text-sm text-brand-gray">
          用你的学员账号登录,查看自己的成长记录。
        </p>

        <div className="mt-6">
          <LoginForm />
        </div>

        <p className="mt-6 text-xs text-brand-gray">
          账号由 OMNIAPATH 管理员创建,暂不开放注册。
        </p>
      </div>
    </div>
  );
}
