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
- 2026-12-19: Plan approved (GO public+shells). Scaffold created; no capture/build/deploy yet. Next: T0 decisions + T1 frontend scaffold.
