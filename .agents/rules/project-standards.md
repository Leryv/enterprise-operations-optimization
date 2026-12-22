---
trigger: always_on
---

# Project 01 Standards — Enterprise Operations Optimization

- Run 100% client-side with Redux Toolkit (`@reduxjs/toolkit`, `react-redux`) and zero backend/database.
- Keep `CMO` unexpanded everywhere.
- Never publish P01's banned query-improvement percentage claim in source, comments, tests, or `dist/`.
- Show `reported; measurement details pending` inline on all timing metrics (`~30 min -> ~5-10 s`, `~20 s -> ~10 s`).
- Hide status and contribution badges while `statusConfirmed` and `contributionConfirmed` are `false`.
- Enforce mandatory `Changed By` and `Reason` validation inside `operationsSlice.ts` before mutating records.
- Respect `menuLoggingEnabled` and per-menu `menuChannels` toggles for every logged action.
- Wrap all SVG diagrams in `<figure>` with `<figcaption>` and screen-reader step lists.
- Keep TypeScript `strict: true` and `noUncheckedIndexedAccess: true` with zero `any`.
- Always pass `npm run check` (`lint && typecheck && test && build && check:content`).
