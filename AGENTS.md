# AGENTS.md — Project 01: Enterprise Operations System Optimization

## Purpose
Maintain the standalone, sanitized, 100% client-side interactive case study for **Project 01 (`enterprise-operations-optimization`)**, demonstrating query optimization context, the CMO 300-record on-demand endpoint workflow, data-correction tools with mandatory attribution/reason fields, and menu-level audit logging controls via Redux Toolkit.

## Non-Negotiable Rules
1. **Zero backend / zero database.** All features run in browser memory using Redux Toolkit (`src/store/operationsSlice.ts`) with optional `localStorage` persistence and a **Reset Mock Data** button.
2. **Keep `CMO` unexpanded.** Never invent or guess what `CMO` stands for in copy, diagrams, comments, or tests.
3. **Never include the banned P01 query-improvement percentage.** The unverified frontend/query improvement percentage figure is strictly banned from source code, data, UI, and build output (enforced by `scripts/check-content.ts`).
4. **Qualify all `reported` metrics.**
   - CMO endpoint (300 records): `~30 min → ~5–10 s` (*reported; measurement details pending*)
   - Search feature: `~20 s → ~10 s` (*reported; measurement details pending*)
   - Data creation (logged): `~20 s → ~10 s` (*reported; measurement details pending*)
5. **Hide unconfirmed badges.** `statusConfirmed` and `contributionConfirmed` are `false` — do not render status or contribution badges.
6. **Keep original stack generic.** List `SQL` and `Backend Application Layer` for the sanitized enterprise project; separate `React`, `TypeScript`, `Redux Toolkit`, `Tailwind CSS`, and `Vite` clearly as the simulation stack.
7. **No hype words & no secrets.** Never add real company names, schemas, endpoints, credentials, IPv4 addresses, `TODO_`, or banned words.
8. **Quality gate.** Always run `npm run check` (`lint && typecheck && test && build && check:content`) before committing.

## References
- `../master_prompt_v4_1_vercel_redux_state.md`
- `../Prompt.md`
- `.agents/rules/project-standards.md`
- `.agents/skills/`
