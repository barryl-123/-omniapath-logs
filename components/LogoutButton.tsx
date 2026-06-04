"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="inline-flex flex-none items-center gap-1.5 border border-brand-line px-3 py-1.5 text-[13px] text-brand-gray transition-colors hover:border-brand-blue-light hover:text-brand-ink"
    >
      <LogOut size={15} strokeWidth={1.75} />
      登出
    </button>
  );
}
