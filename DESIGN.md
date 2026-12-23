# DESIGN.md — Dense Back-Office Operations Console

Concise visual and structural specification for the `enterprise-operations-optimization` interactive console and sanitized case study.

## 1. Layout Architecture

- **Shell**: Persistent `220px` left sidebar (`64px` collapsed) with a `2px` emerald active indicator bar, paired with a sticky `48px` top header bar containing a single breadcrumb (`OpsConsole / View`), inline master-logging status pill, `EN | ID` segmented switcher, theme toggle, and Reset Demo control.
- **Unboxed Page Headers**: Every route renders its `<h1>`, concise subtitle, and primary actions directly on the canvas — never wrapped in a hero card or gradient banner.
- **Task-Runner Entry (`/`)**: A single hairline-divided 3-column horizontal strip (`01` / `02` / `03`) provides direct 1-click access to CMO batch execution, record correction, and menu-level audit toggles, followed by a unified 4-cell telemetry strip and an asymmetric 12-column workbench (`7` cols execution console, `5` cols structured audit diff stream).
- **Fused Data Frames (`/data-correction`, `/log-settings`)**: Search and filter toolbars sit inside the same `1px`-bordered frame flush above the data table, separated by a single bottom hairline.
- **Reading Layout (`/case-study`)**: Two-column layout pairing tabbed narrative/SVG architecture diagrams (`8` cols) with a flat `At a Glance` specification list (`4` cols) and inline confidentiality note.

## 2. Palette Restraint

One primary functional accent (emerald green) paired with muted neutral surfaces and crisp hairlines.

| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| `--bg` | `#F4F7F4` | `#071209` | Page canvas |
| `--surface` | `#FFFFFF` | `#0F1F13` | Panels, tables, drawers |
| `--sidebar` | `#FAFDFA` | `#0B180E` | Navigation rail |
| `--surface-muted` | `#F0F5F1` | `#162B1B` | Toolbars, pills, code blocks |
| `--heading` | `#0B170D` | `#F3FEF5` | Headings and primary values |
| `--text` | `#1B2C1E` | `#ECFDF0` | Body copy |
| `--text-muted` | `#526D57` | `#93B89B` | Labels, timestamps, metadata |
| `--border` | `#D9E8DC` | `#1F3B26` | Structural `1px` hairlines |
| `--accent` | `#1AAC32` | `#22C55E` | Active rail, primary actions, links |
| `--accent-hover` | `#127C24` | `#16A34A` | Hover state for primary actions |

## 3. Typography Scale

- **UI / Headings**: `Plus Jakarta Sans Variable` (self-hosted via `@fontsource-variable/plus-jakarta-sans`). Headings use `letter-spacing: -0.02em`.
- **Data / Codes / Telemetry**: `JetBrains Mono Variable` (self-hosted via `@fontsource-variable/jetbrains-mono`).
- **Numeric Discipline**: `.tabular-nums` (`font-variant-numeric: tabular-nums`) is applied to all KPI figures, quantities, batch counts, timestamps, record IDs, and table numbers.
- **Hierarchy**:
  - Page `<h1>`: `22px–24px`, semibold (`600`)
  - Section / Panel title: `13px–14px`, semibold (`600`)
  - Table headers & eyebrows: `11px`, uppercase, `0.04em` tracking, muted ink
  - Body / Table cells: `13px`, regular (`400`)
  - Diff tokens / Badges: `11px`, medium (`500`)

## 4. Border & Surface Hierarchy

- **Flat Surfaces**: `border-radius: 6px` on containers, inputs, and buttons (`4px` on small pills). `box-shadow: none` on cards and buttons.
- **Hairline Separation**: Grouping relies on `1px solid var(--border)` edges, `divide-x`/`divide-y` internal rules, and subtle tonal contrast between `--bg`, `--surface`, and `--surface-muted`.
- **Alerts**: Static disclaimers and coupling explanations render as quiet `border-l-2` inline notes on the canvas or panel edge. Ant Design `<Alert>` is reserved strictly for transient validation errors and dynamic feedback.

## 5. Status-Pill Rules

- Colored tag fills are replaced by `StatusPill` (`src/components/common/StatusPill.tsx`): a neutral `--surface-muted` pill with a `1px` `--border` outline and a `6px` semantic dot.
- **Dot Semantics**:
  - `emerald`: Active (Y), Verified, Live-coupled, Data Correction logged
  - `amber`: Pending, Inactive (N), Unlogged warning, reported qualifier
  - `sky`: Adjusted state, CMO process event
  - `slate`: Directory mock config, neutral category metadata
  - `rose`: Destructive or error state
