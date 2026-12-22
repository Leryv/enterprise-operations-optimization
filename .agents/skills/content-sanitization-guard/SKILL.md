---
name: content-sanitization-guard
description: >-
  Use this skill when auditing Project 01 data, diagrams, UI copy, or dist
  bundles for CMO expansion leaks, banned percentage metrics, missing reported
  qualifiers, banned hype words, or enterprise confidentiality issues.
---

# Content Sanitization Guard (Project 01)

## Steps

1. **Enterprise anonymization**
   - Confirm no real company/client names, internal URLs, hostnames, IPv4 addresses, credentials, DB/table/column names, or proprietary code appear.
2. **CMO & banned-metric checks**
   - Confirm `CMO` is used strictly without any guessed expansion.
   - Confirm the banned P01 query-improvement percentage claim does not appear anywhere in `src/`, `index.html`, or `dist/`.
3. **Evidence & badge discipline**
   - Confirm all three reported timings (`~30 min -> ~5-10 s`, search `~20 s -> ~10 s`, creation `~20 s -> ~10 s`) carry inline `reported; measurement details pending` qualifiers.
   - Confirm `statusConfirmed: false` and `contributionConfirmed: false` prevent unconfirmed badges from rendering.
   - Confirm GitHub remains hidden while `showGithub: false`.
4. **Automated scan**
   - Run `npm run check:content` and verify `0 findings` across both `src/data/` and `dist/`.
