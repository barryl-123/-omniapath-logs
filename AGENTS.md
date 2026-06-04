# OMNIAPATH Logs — Project Spec

**Current build: v2 (Phase 1 — multi-student accounts + persistence).** Source of truth: `docs/SPEC-v2.md`.
v2 adds real Supabase Auth + Postgres persistence + per-student data isolation (RLS) on top of the v1 prototype. Internal-only: no public, no parent/school access, no self-registration, no AI, no media upload (fields reserved). **Students can only ever see their own data — enforced by RLS at the database, not the frontend.**

**North star (Part A of the brief — NOT this task):** a youth growth-data infrastructure with **Alibaba Cloud** — OSS for media + 百炼/通义千问 for AI analysis; 3 layers (data → AI insight → portfolio); validate-the-loop-before-platform. Phase 2+. Don't build it now. The seams are already left: `lib/repo.ts` (all DB access behind one layer) and `lib/insights.ts` (empty AI interface, not called).

**Stack:** Next.js 16 (App Router) + React 19 + TypeScript + Tailwind v4 (CSS `@theme`, no `tailwind.config.js`) + lucide-react + **Supabase** via **`@supabase/ssr`** (do NOT use the deprecated `auth-helpers`). Needs `.env.local` with `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY` (template: `.env.local.example`). Code compiles without keys, but login/data need a real Supabase project — see setup steps in `docs/SPEC-v2.md`. SQL: `supabase/schema.sql` + `supabase/seed.sql`.

**Key files:** `proxy.ts` + `lib/supabase/*` (session + route protection); `app/login/` (login, no signup/forgot); `app/page.tsx` (server: auth → fetch via repo → render); `components/App.tsx` (client dashboard, 4 tabs); `data/reports.ts` (static report/digest for 林子睿 only); `lib/repo.ts` (DB seam); `lib/insights.ts` (AI seam, unimplemented).

**Version history (all recoverable in git):** `v1` branch + commit `46f718a` = frontend-only prototype (`docs/SPEC-v1.md`); `v3-archive` branch + commit `dfe6979` = abandoned AI-native cohort build (`docs/SPEC-v3.md`, used Anthropic/OpenAI/Resend — superseded by the Alibaba north star). `main` = v2.

**Design system (strict — OMNIAPATH brand v1.0):** brand palette only (tokens in `app/globals.css`), no emoji, no gradients, no other hues, radius ≤ 8px, generous whitespace, one deep-blue focus per view. 已展现 = blue tag; 发展中 = gray; milestone track dot = blue, others gray. The login page follows the brand too.

<!-- BEGIN:nextjs-agent-rules -->
## Next.js 16 — breaking changes

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices. Already encountered:
- Dynamic route `params` is now a `Promise<…>` and must be `await`ed.
- Use the global `PageProps<'/path'>` helper for typing — no import needed.
- `cookies()` from `next/headers` is async — `await` it (see `lib/supabase/server.ts`).
- The `middleware.ts` convention is renamed to `proxy.ts` (export a `proxy` function). The old name still runs but warns. We use `proxy.ts`.
<!-- END:nextjs-agent-rules -->
