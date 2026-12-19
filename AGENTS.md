# AGENTS.md (facebook-por)

Direct, evidence-first clone. No secrets. No auth bypass.

## Rules
- Read `TODO.md` + `context/AGENT.md` before work. One task in progress.
- Never invent FB private/auth-gated copy. Public captured = verbatim evidence; auth routes = UI shell + explicit "sign-in required / not publicly capturable" state.
- Evidence in `agent/evidence/` (gitignored). Route truth in `agent/route-ledger.md` + `frontend/src/data/routes.ts`.
- No emojis. No flat color placeholders. Real assets only. Mobile+desktop responsive (375–1440+).
- Before heavy install/build: check `free -h`; use `NODE_OPTIONS=--max-old-space-size=1024` when needed.
- Verify with real commands; mark `[x]` only after exit 0. No `git add -A`, no secret commits, no push/deploy without recorded confirmation.

## Stack
- `frontend/`: Next.js App Router, TypeScript strict, Tailwind, Framer Motion, lucide-react, zod.
- `agent/`: clone evidence, route ledger, notes/scripts.
