# Project 01 — Enterprise Operations System Optimization

Standalone, **100% client-side** interactive case study and Redux Toolkit simulation for **Andika Ibnu Mubarok**'s portfolio (`enterprise-operations-optimization`), configured for static deployment on **Vercel**.

> **Availability:** Internal enterprise system — sanitized case study with client-side interactive simulation.
>
> **Simulation Disclaimer:** *Interactive client-side simulation using mock data (Redux state, no database). Not production data.*

## Case Study Overview

Refactored slow queries and a manually activated background loop in an internal enterprise system, and added data-correction tools with mandatory user attribution, reason fields, and menu-level audit logging controls.

### Known Responsibilities (Sanitized)

1. Refactored database queries and backend functions to improve data retrieval and UI responsiveness.
2. Replaced the periodic **CMO** background process (processed **300 records**, loop had to be **activated manually**, ~30 min) with an on-demand **endpoint** (~5–10 s, *reported; measurement details pending*). The abbreviation **CMO** is intentionally kept unexpanded.
3. Reduced search feature response time from ~20 s to ~10 s (*reported; measurement details pending*).
4. Reduced data-creation response time from ~20 s to ~10 s (*reported; measurement details pending*) while adding action logging.
5. Built data-correction tools for human input errors with mandatory `Changed By` and `Reason` fields.
6. Implemented menu-level logging with on/off monitoring controls to improve traceability and maintainability.

### Evidence & Confidentiality Rules

- `statusConfirmed: false` and `contributionConfirmed: false` — unconfirmed status/contribution badges are intentionally hidden.
- `reported` timing figures always display inline qualifiers (`reported; measurement details pending`).
- Company names, real URLs, IPs, credentials, database/table/column names, and proprietary code are strictly excluded.

## Interactive Redux Toolkit Simulation (`src/store/operationsSlice.ts`)

Zero backend and zero database — state lives in Redux Toolkit with `localStorage` persistence and a **Reset Mock Data** action:

- **Operational Records Table & Search/Filter** — Filter mock operational batch records by keyword and processing state with `aria-live="polite"` result announcements.
- **Create Record Form** — Add new mock operational records with automatic `DATA_CREATION` audit logging (respecting the Menu-Level Logging toggle).
- **Data Correction Form** — Edit record fields with **mandatory** `Changed By` and `Reason` validation (blocks submission if empty or unchanged).
- **Menu-Level Logging On/Off Toggle** — Switch master monitoring or per-menu channels (`Data Correction`, `Data Creation`, `CMO Endpoint`) On/Off:
  - When **On**, every action appends a structured diff entry (`who`, `when`, `before → after`, `reason`) to the live Audit Log viewer.
  - When **Off**, the state updates without writing a log entry and increments the unlogged counter transparently.
- **CMO 300-Record Endpoint Trigger** — Compare the legacy manual background loop (~30 min, *reported*) against the on-demand endpoint (~5–10 s, *reported*) and trigger a simulated run.
- **Reset Mock Data** — Restores exact deterministic initial state and clears persisted `localStorage`.

## Architecture

```text
01-enterprise-operations-optimization/
├─ .agents/                  # Antigravity rules & AI skills
├─ .claude/                  # Claude Code memory, skills & slash commands
├─ AGENTS.md / CLAUDE.md     # Agent instructions
├─ scripts/check-content.ts  # Banned-word, TODO_, banned-metric & secret scanner
├─ src/
│  ├─ components/
│  │  ├─ case-study/         # AtAGlance, TableOfContents, MetricCard, DecisionRecordCard, ConfidentialNote
│  │  ├─ demos/              # OperationsOptimizationDemo & focused subpanels
│  │  ├─ diagrams/           # Accessible hand-authored SVG diagrams + DiagramFigure
│  │  └─ layout/             # SkipLink, SiteHeader, ThemeToggle, SiteFooter, ContactLinks
│  ├─ data/                  # profile.ts, project01.ts (source of truth)
│  ├─ lib/                   # visibility.ts (evidence, badge, link & consent gates)
│  ├─ store/                 # index.ts (store + localStorage sync), operationsSlice.ts
│  ├─ styles/globals.css     # Stone + blue design tokens, light/dark, focus, reduced-motion
│  └─ types/domain.ts        # Strict TypeScript domain models
├─ tests/                    # store.test.ts, content.test.ts, demo.test.tsx
└─ vercel.json               # Security headers, asset caching & SPA fallback rewrite
```

> **Note:** The original enterprise system's stack is kept generic (`SQL`, `Backend Application Layer`) until confirmed. `React`, `TypeScript`, `Redux Toolkit`, `Tailwind CSS`, and `Vite` power this **client-side simulation app**.

## Local Development & Quality Checks

```bash
npm install
npm run dev
```

Available scripts:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite dev server |
| `npm run lint` | Run ESLint (TypeScript + React Hooks + `jsx-a11y`) |
| `npm run typecheck` | Run `tsc --noEmit` (`strict: true`, `noUncheckedIndexedAccess: true`) |
| `npm run test` | Run Vitest unit & component tests |
| `npm run build` | Typecheck + Vite production build into `dist/` |
| `npm run preview` | Preview production bundle locally |
| `npm run check:content` | Scan `src/data/` and `dist/` for banned words, `TODO_`, banned metric, and sensitive patterns |
| `npm run check` | Full gate: `lint && typecheck && test && build && check:content` |

## Deploy on Vercel

1. Push this standalone repository's `main` branch to its GitHub repository (e.g., `Leryv/01-enterprise-operations-optimization`).
2. In Vercel, import that repository directly.
3. Preset: **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
4. Deploy — `vercel.json` is already configured.

## AI Agent Configuration

- `.agents/rules/project-standards.md` — Always-on Antigravity workspace rules
- `.agents/skills/` & `.claude/skills/` — `content-sanitization-guard`, `operations-redux-audit-workflow`, `vercel-static-qa`
- `.claude/commands/` — `/check` and `/sanitize`
