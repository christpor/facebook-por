# Verification — facebook-por

## 2026-12-19

- `bun run build`: PASS (exit 0, 27 generated routes, 31 served paths incl. aliases/dynamic samples).
- `bun run lint`: PASS (no ESLint warnings or errors).
- `bun run typecheck`: PASS (tsc --noEmit exit 0).
- `bun ../agent/scripts/verify-routes.ts http://127.0.0.1:43173`: PASS (checked=31 failed=0).
- `bun ../agent/scripts/verify-routes.ts https://facebook-por.vercel.app`: PASS (checked=31 failed=0).
- Next.js upgraded to patched 15.5.31 after Vercel blocked 15.3.2; build/lint/typecheck re-run PASS.
- Demo sign-in and bundled Inter font pass: `bun run typecheck`, `bun run lint`, `bun run build`, local font asset HTTP 200, and local route sweep `bun ../agent/scripts/verify-routes.ts http://localhost:3000` all PASS (checked=31 failed=0).
- Production demo login/font deploy pass: alias `/login` and `/feed` HTTP 200, alias font asset HTTP 200, deployment-host font follows redirect to final HTTP 200, login page contains demo sign-in notice, and `bun ../agent/scripts/verify-routes.ts https://facebook-por.vercel.app` PASS (checked=31 failed=0).

## Not verified
- Source screenshots and pixel-parity: not captured because facebook.com robots/terms prohibit automated collection. No clone-use `verify_clone.py` manifest produced (no source evidence).
- Logged-in page content/states: not observed; auth-gated routes are honest shells.
- Automated browser screenshots at 375/1440: no local Chromium/Playwright binary available; responsive CSS implemented and build/route checks passed, but visual screenshots remain unverified.
- Real authentication/backend: intentionally not connected; demo sign-in only opens local shells.
