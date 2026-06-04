"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

// 登录表单:邮箱 + 密码。无注册、无找回密码。
export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);

    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (signInError) {
      setError("邮箱或密码不正确,请重试。");
      setSubmitting(false);
      return;
    }

    router.push("/");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="email"
          className="block text-[13px] font-medium text-brand-gray"
        >
          邮箱
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1.5 w-full border border-brand-line px-3 py-2 text-[15px] text-brand-ink focus:border-brand-blue focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="block text-[13px] font-medium text-brand-gray"
        >
          密码
        </label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1.5 w-full border border-brand-line px-3 py-2 text-[15px] text-brand-ink focus:border-brand-blue focus:outline-none"
        />
      </div>

      {error && (
        <p className="border border-brand-line bg-[#fafafa] px-3 py-2 text-[13px] font-medium text-brand-ink">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting || email.trim().length === 0 || password.length === 0}
        className="w-full bg-brand-blue px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-blue-light disabled:cursor-not-allowed disabled:opacity-40"
      >
        {submitting ? "登录中…" : "登录"}
      </button>
    </form>
  );
}
