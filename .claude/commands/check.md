Run the complete Project 01 quality gate:
1. Run `npm run check` (ESLint, TypeScript typecheck, Vitest tests, Vite build, and content scan).
2. Confirm `0 findings` from `scripts/check-content.ts` on both `src/data/` and `dist/`.
3. Verify `vercel.json` security headers and SPA fallback rewrite.
