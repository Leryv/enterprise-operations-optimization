# Enterprise Operations System Optimization

Standalone, **100% client-side** multi-route interactive case study and operations console for **Andika Ibnu Mubarok**'s portfolio (`enterprise-operations-optimization`), built with **React, TypeScript, Ant Design v5, React Router v6, Redux Toolkit, Tailwind CSS, and Vite** for static deployment on **Vercel**.

- **Live Demo:** https://enterprise-operations-optimization.vercel.app
- **Theme:** Emerald Green & White (Light & Dark mode)
- **Languages:** Bilingual **English (`EN`)** & **Bahasa Indonesia (`ID`)** via Redux Toolkit (`localStorage`: `andika_locale`, `andika_theme`)

> **Availability:** Internal enterprise system — sanitized case study with client-side interactive simulation.
>
> **Simulation Disclaimer:** *Interactive client-side simulation using mock data (Redux state, no database). Not production data.*

## Multi-Route Interactive Experience

| Route | Screen | Highlights |
| --- | --- | --- |
| `/` | **Operations Dashboard** | Compact hero with guided 3-step Recruiter Quick-Try bar, live KPI `Statistic` cards, CMO batch processing panel (Year/Month/Status filters, simulated run + result modal, undo), and Recent Audit Activity timeline |
| `/data-correction` | **Data Correction & Batch Console** | Searchable/filterable Ant Design `Table`, Correction `Drawer` with mandatory `Changed By` & `Reason` validation and before/after diff preview, Create Record `Modal`, and 300-record CMO batch trigger |
| `/log-settings` | **Audit Log Settings** | Master logging switch and 8-row module directory (`nama_menu` concept) with Active `(Y)` / Inactive `(N)` switches coupled directly to Redux audit logging, plus filterable Audit Log viewer |
| `/case-study` | **Architecture & Case Study** | Full bilingual technical write-up organized in Ant Design `Tabs`, preserving all 3 hand-authored SVG diagrams, decision records, constraints, and confidentiality notes |

## Case Study Overview (Sanitized)

1. Refactored database queries and backend functions to improve data retrieval and UI responsiveness.
2. Replaced the periodic **CMO** background process (processed **300 records**, loop had to be **activated manually**, ~30 min) with an on-demand **endpoint** (~5–10 s, *reported; measurement details pending*). The abbreviation **CMO** is intentionally kept unexpanded.
3. Reduced search feature response time from ~20 s to ~10 s (*reported; measurement details pending*).
4. Reduced data-creation response time from ~20 s to ~10 s (*reported; measurement details pending*) while adding action logging.
5. Built data-correction tools for human input errors with mandatory `Changed By` and `Reason` fields.
6. Implemented menu-level logging with on/off monitoring controls to improve traceability and maintainability.

### Evidence & Confidentiality Rules

- `statusConfirmed: false` and `contributionConfirmed: false` — unconfirmed status/contribution badges are intentionally hidden.
- `reported` timing figures always display inline qualifiers (`reported; measurement details pending`).
- Company/client names, real URLs, IPs, credentials, database/table/column names, and proprietary code are strictly excluded and enforced by `scripts/check-content.ts`.

## Local Development & Quality Checks

```bash
npm install
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite dev server |
| `npm run lint` | Run ESLint (TypeScript + React Hooks + `jsx-a11y`) |
| `npm run typecheck` | Run `tsc --noEmit` (`strict: true`, `noUncheckedIndexedAccess: true`) |
| `npm run test` | Run Vitest unit & component tests |
| `npm run build` | Typecheck + Vite production build into `dist/` (with `vendor` chunk splitting) |
| `npm run preview` | Preview production bundle locally |
| `npm run check:content` | Scan `src/data/` and `dist/` for banned words, confidential names, `TODO_`, banned metrics, and secrets |
| `npm run check` | Full gate: `lint && typecheck && test && build && check:content` |

## Deploy on Vercel

Imported directly from `Leryv/enterprise-operations-optimization` (`main` branch), Framework Preset: **Vite** (`npm run build` → `dist/`). `vercel.json` handles SPA rewrites for all sub-routes (`/data-correction`, `/log-settings`, `/case-study`), security headers, and asset caching.

## AI Agent Configuration

- `.agents/rules/project-standards.md` — Always-on Antigravity workspace rules
- `.agents/skills/` & `.claude/skills/` — `content-sanitization-guard`, `operations-redux-audit-workflow`, `vercel-static-qa`
- `.claude/commands/` — `/check` and `/sanitize`
