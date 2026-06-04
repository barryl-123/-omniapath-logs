# OMNIAPATH Logs — Project Spec

**Current build: v1 (frontend-only prototype).** Source of truth: `docs/SPEC-v1.md`.
As of 2026-06-04 Barry deliberately reverted the `main` build from v3 back to the v1 prototype: a pure front-end growth-record app — **no AI, no backend, no auth**. Four tabs (成长时间线 + Composer / 作品集 / 静态成长报告 / 静态家长周报), single student (林子睿 · 项目「翻篇」), React state only. Runs with `npm install && npm run dev` — no env vars, no external services.

**v3 is archived, not deleted.** The full AI-native cohort build (Supabase + Auth + Claude API + Whisper + Resend + 4 AI layers, 7 milestones) lives on the **`v3-archive`** branch and in commit `dfe6979`; its spec is `docs/SPEC-v3.md` on that branch. Do NOT pull v3 code into the v1 build unless Barry explicitly says so.

**Stack:** Next.js 16 (App Router) + React 19 + TypeScript + Tailwind v4 (CSS `@theme` in `app/globals.css`, no `tailwind.config.js`) + lucide-react. Entry: `app/page.tsx` → `components/App.tsx` (client component, owns the tab + entries state). Seed data: `data/seed.ts`. Types: `data/types.ts`.

**Design system (strict — OMNIAPATH brand v1.0):** brand palette only (tokens in `app/globals.css`), no emoji, no gradients, no other hues, radius ≤ 8px, generous whitespace, one deep-blue focus per view. 已展现 = blue tag; 发展中 = gray; milestone track dot = blue, others gray.

<!-- BEGIN:nextjs-agent-rules -->
## Next.js 16 — breaking changes

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices. Already encountered:
- Dynamic route `params` is now a `Promise<…>` and must be `await`ed.
- Use the global `PageProps<'/path'>` helper for typing — no import needed.
<!-- END:nextjs-agent-rules -->
