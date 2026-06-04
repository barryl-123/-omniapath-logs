import { createBrowserClient } from "@supabase/ssr";

// 浏览器端 Supabase client(读取 middleware/server 写入的 cookie session)
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
