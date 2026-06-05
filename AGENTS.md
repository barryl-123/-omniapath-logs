# OMNIAPATH Logs — Project Spec

**Current `main` build: v3 frontend preview (login-free).** Source of truth: `docs/SPEC-v3.md` (产品总纲 v3).
On 2026-06-04 Barry chose to skip the Supabase/login step for now ("先不管注册") to see the product fast. So `main` is a **login-free, frontend-only** build: single demo student **Yeyang**, data from `data/seed.ts` + React state, `npm run dev` with zero env/services. It implements the v3 product surface — headline = the **7-section 作品集** (About the Builder / Project Overview / User Discovery / Build & Iteration / Feedback / Decisions & Pivots / Reflection & Growth). Yeyang's project is now **burbur** (a closed-loop workflow tool) — draft content in `data/seed.ts` extrapolated from Barry's short description; refine freely. There is also a **过程记录** tab (5 tabs total) with **structured capture** — Interview Log / Iteration Timeline / Feedback Loop forms — whose records **auto-fill** the portfolio's User Discovery / Build & Iteration / Feedback sections (portfolio = by-product of process). This pulled Part C's structured-capture idea forward into the frontend, added 2026-06-04 after Barry pushed back that the cosmetic-only preview had no functional improvement. Header uses the real **OMNIAPATH logo** (`public/omniapath-logo.png`, cropped from the company wordmark). Each 作品集 section also supports **evidence upload** (`components/EvidenceBlock.tsx`): click 上传证据 → attach a file/image (object-URL preview) or paste a link → renders as an evidence card (frontend-only, not persisted across reload). Evidence cards are **editable + deletable** (pencil / trash on each card; `CardEditor` in `EvidenceBlock.tsx`). The whole UI has a **中/EN language toggle** — one button in the header (`lib/i18n.tsx`: `LangProvider`/`useLang`, all chrome strings in `STR`). Toggling switches interface chrome only; Yeyang's authored content stays in its original language. The header shows the project as a **clickable button** (项目 · burbur pill → `/burbur`); **timeline entries are editable + deletable** (pencil/trash per `EntryCard`, inline `EntryEditor`); and brand is reinforced with a top brand-blue accent bar (in `App.tsx`) + a branded footer (`Footer.tsx`: logo + tagline "From First Idea to First Customer").

**Product framing (v3):** a **process ePortfolio** platform — "turn the real build process into a living ePortfolio." AI is reframed from "coach" to **AI Portfolio Assistant** (organizes evidence into a growth narrative; not a chat coach). Tagline "From First Idea to First Customer" unchanged. Age range 12–22.

**burbur — separate product, prototyped at `/burbur`.** Yeyang's actual project, built as its own tool (2026-06-04). Closed-loop ops workflow: log customer info + meeting conversations (**input**) → system keeps them as searchable records + surfaces open follow-up to-dos (**output**) → those to-dos drive the next day's input. `app/burbur/page.tsx` → `components/burbur/BurburApp.tsx`, data `data/burbur.ts`. Frontend-only React state, Chinese UI (no i18n yet), brand-consistent. Tabs: 今天 (input→output) / 客户 / 会议 (both searchable). Built as a route in this repo for speed — **intended to be extracted to its own product/repo once validated.**

**Full multi-student + Supabase auth build (Part B) is DONE and parked on the `v2` branch** — login, Postgres, per-student RLS isolation, 2 demo students, SQL + setup steps. It just needs a Supabase project + `.env.local`. When Barry wants real accounts, resume from `v2` (or merge it forward).

**North star (Part A — NOT this task):** youth growth-data infrastructure with **Alibaba Cloud** (OSS media + 百炼/通义千问 AI); 3 layers (data → AI insight → portfolio); validate-the-loop-before-platform. Part C = Phase-2 cohort PRD (structured Interview/Iteration/Feedback capture, mentor review + its own RLS, private sharing). Seam kept on `main`: `lib/insights.ts` (empty AI interface, not called). (On `v2`, `lib/repo.ts` is the DB seam.)

**Stack:** Next.js 16 (App Router) + React 19 + TypeScript + Tailwind v4 (CSS `@theme`, no `tailwind.config.js`) + lucide-react. `main` adds nothing external. (`v2` adds Supabase via `@supabase/ssr`.)

**Key files (main / v3 preview):** `components/Header.tsx` (real OMNIAPATH logo via next/image from `public/omniapath-logo.png`); `app/page.tsx` → `components/App.tsx` (client; holds tab + entries + interviews/iterations/feedbacks + evidence state); `components/CaptureView.tsx` (过程记录 tab — 3 structured forms: Interview/Iteration/Feedback, add→list); `components/Portfolio.tsx` (7-section; auto-fills 3 sections from captures; each section embeds `components/EvidenceBlock.tsx` for file/image/link upload); `data/seed.ts` (Yeyang + **burbur** draft content — project w/ targetUser/goal/motivation, 6 entries, capabilities, 7-section, digest, seedInterviews/seedIterations/seedFeedbacks); `data/types.ts` (incl. InterviewLog/IterationEvent/FeedbackItem/EvidenceCard); `lib/i18n.tsx` (中/EN toggle: LangProvider/useLang/STR — every component is "use client" + uses `t()`); `lib/insights.ts` (AI seam). **burbur tool (separate product):** `app/burbur/page.tsx` → `components/burbur/BurburApp.tsx`, data `data/burbur.ts`.

**Version history (all recoverable in git):**
- `main` = v3 frontend preview (Yeyang, no auth) — current
- `v2` branch + commit `deddbd2` = multi-student Supabase auth build (`docs/SPEC-v2.md`)
- `v1` branch + commit `46f718a` = original frontend-only prototype (`docs/SPEC-v1.md`)
- `v3-archive` branch + commit `dfe6979` = abandoned early AI-native cohort build (used Anthropic/OpenAI/Resend — superseded by the Alibaba north star)

> Naming caution: `docs/SPEC-v3.md` on `main` = the NEW 产品总纲 v3. The OLD AI-native v3 spec is a *different file* living only on the `v3-archive` branch. Don't conflate them.

**Design system (strict — OMNIAPATH brand v1.0):** brand palette only (tokens in `app/globals.css`), no emoji, no gradients, no other hues, radius ≤ 8px, generous whitespace, one deep-blue focus per view. 已展现 = blue tag; 发展中 = gray; milestone track dot = blue, others gray.

<!-- BEGIN:nextjs-agent-rules -->
## Next.js 16 — breaking changes

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices. Already encountered:
- Dynamic route `params` is now a `Promise<…>` and must be `await`ed.
- Use the global `PageProps<'/path'>` helper for typing — no import needed.
- `cookies()` from `next/headers` is async — `await` it (see `lib/supabase/server.ts` on the `v2` branch).
- The `middleware.ts` convention is renamed to `proxy.ts` (export a `proxy` function). The old name still runs but warns.
<!-- END:nextjs-agent-rules -->
