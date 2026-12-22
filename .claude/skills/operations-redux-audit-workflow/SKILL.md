---
name: operations-redux-audit-workflow
description: >-
  Use this skill when modifying operationsSlice.ts, data-correction validation,
  record creation, menu-level audit logging toggles, CMO 300-record simulation,
  or Audit Log diff rendering in Project 01.
---

# Operations Redux Audit Workflow

## State Contract (`src/store/operationsSlice.ts`)

- `records`: deterministic mock operational records (`OPS-1041`..`OPS-1046`).
- `auditLogs`: newest-first structured entries containing `id`, `action`, `menu`, `recordId`, `actor`, `reason`, `timestamp`, and `changes` (`field`, `before`, `after`).
- `menuLoggingEnabled`: master On/Off toggle.
- `menuChannels`: granular toggles for `correction`, `creation`, and `cmo`.
- `unloggedChangesCount`: tracks mutations executed while logging was turned off.
- `cmoBatchState`: tracks the 300-record CMO batch simulation (`legacy-loop` vs `on-demand-endpoint`).

## Invariants

1. `correctRecord` MUST reject submissions where `changedBy.trim()` is empty, `reason.trim()` is empty, or zero fields changed.
2. Audit entries are written if and only if `state.menuLoggingEnabled && state.menuChannels[menu]` is `true`.
3. `resetMockData` MUST restore deterministic initial seed data and clear persisted `localStorage`.
4. Every reducer change must be covered in `tests/store.test.ts` and `tests/demo.test.tsx`.

## Verification

Run `npm run test` and `npm run typecheck` after any reducer or demo UI change.
