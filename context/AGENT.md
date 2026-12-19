# AGENT.md — facebook-por

## Mission
Clone facebook.com into a responsive (desktop+mobile) Next.js app with full route ledger. Repo `christpor/facebook-por`, Vercel project `facebook-por` -> `facebook-por.vercel.app`.

## Hard constraints
- No bypassing Facebook auth/anti-bot/rate limits. Public evidence only unless user provides owned screenshots/recording.
- Every discovered public route gets evidence row. Every major FB surface gets a real route + responsive UI; auth-gated = honest shell/state, no fabricated private copy.
- No emojis, no `any`, no placeholder color blocks for imagery, no secrets.

## Layout
- `frontend/` app code. `agent/evidence/` (gitignored) capture artifacts. `agent/route-ledger.md` route truth. `context/` decisions/handoff.

## Verify
- `cd frontend && bun run lint && bun run build` (NODE_OPTIONS=--max-old-space-size=1024 if tight RAM).
- Manual responsive sweep: 375/390/768/1024/1440.

## LAST SESSION HANDOFF
- 2026-12-19: Shipped scaffold, 31 route paths, responsive shells, evidence ledger, GitHub repo (`christpor/facebook-por`, public), Vercel production `https://facebook-por.vercel.app`. Build/lint/typecheck PASS; route sweep PASS locally and on production (checked=31 failed=0).
- Not verified: source screenshots/pixel parity and logged-in content (facebook.com robots/terms block automated collection); visual screenshots at 375/1440 (no local browser binary); Vercel Git auto-deploy (GitHub Login Connection missing).
- 2026-12-19 local follow-up: login form now opens `/feed` in demo mode after Zod validation; bundled Inter font replaces the missing Segoe UI fallback; auth typography uses rem units. Verified locally with typecheck, lint, build, font asset HTTP 200, and route sweep (checked=31 failed=0). After explicit GO, pushed as `ad71447`, deployed production, and re-verified alias routes/font/login notice (checked=31 failed=0).
- Next: connect Vercel Git login if desired; provide owned logged-in screenshots/recording to upgrade any auth-shell to evidence-built.
