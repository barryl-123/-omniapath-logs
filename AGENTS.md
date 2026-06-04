# OMNIAPATH Logs — Project Spec

**Source of truth:** `docs/SPEC-v3.md` — read this before doing any non-trivial work on this project. v3 supersedes v1 (static site) and v2 (cohort mode). The product is now an AI-native cohort training system: Supabase + Auth + Claude API + Whisper + Resend + 4 AI layers (voice input, AI coach, instant feedback, parent digests).

**Cohort dates (2026 Summer):** Day 0 (move-in) = 2026-07-15, Day 1 (camp start) = 2026-07-16, Day 9 (demo day) = 2026-07-24.

**Build order:** 7 milestones M1–M7 in `SPEC-v3.md`. Don't skip ahead unless Barry explicitly says so.

**Phase 1 status (already shipped to local):** Public-facing layout + components are done in `app/` and `components/`. Hardcoded data lives in `data/students.ts`. These transfer into M7 (the public `/logs/[slug]` page) once data moves to Supabase.

<!-- BEGIN:nextjs-agent-rules -->
## Next.js 16 — breaking changes

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices. Already encountered:
- Dynamic route `params` is now a `Promise<…>` and must be `await`ed.
- Use the global `PageProps<'/path'>` helper for typing — no import needed.
<!-- END:nextjs-agent-rules -->
