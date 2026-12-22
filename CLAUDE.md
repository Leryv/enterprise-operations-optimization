# CLAUDE.md — Project 01: Enterprise Operations System Optimization

Read `AGENTS.md` first before editing files in `01-enterprise-operations-optimization/`.

## Key Commands
- `npm run dev` — start Vite dev server
- `npm run check` — run `lint && typecheck && test && build && check:content`
- `npm run test` — run Vitest (`tests/store.test.ts`, `tests/content.test.ts`, `tests/demo.test.tsx`)

## Common Pitfalls
- Do not expand `CMO`.
- Do not write the banned P01 query-improvement percentage anywhere in `src/` or `dist/`.
- Keep all prose, metrics, and decisions inside `src/data/project01.ts` and `src/data/profile.ts` (never hard-coded in components).
- Always keep the exact simulation disclaimer visible above the interactive Redux demo.
- Ensure `src/store/operationsSlice.ts` validates non-empty `changedBy` and `reason` before applying corrections, and respects both `menuLoggingEnabled` and `menuChannels[menu]`.

## Available Skills & Commands
- Skills: `.claude/skills/content-sanitization-guard/`, `.claude/skills/operations-redux-audit-workflow/`, `.claude/skills/vercel-static-qa/`
- Commands: `/check`, `/sanitize`
