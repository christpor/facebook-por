# facebook-por

Educational, non-affiliated UI reconstruction of Facebook public-facing and app-shell surfaces.

## Scope and evidence

`facebook.com/robots.txt` disallows automated collection (`User-agent: * Disallow: /`) and states that automated data collection is prohibited without express written permission. The clone-use public capture therefore recorded the root as `excluded` with 0 captured pages. No auth or anti-bot bypass was attempted, and no private Facebook copy/data is fabricated.

- `agent/evidence/crawl-state.json`: capture ledger.
- `agent/route-ledger.md`: every route included in this project with its evidence status.
- `reconstruction-shell`: public-facing layout built from generic interface labels; source copy unavailable.
- `auth-shell`: responsive UI shell with an explicit sign-in-required notice; no private data.

This is not an official Meta product and is not affiliated with Facebook/Meta.

## Local development

```bash
cd frontend
bun install
bun run dev
```

Open `http://localhost:3000`.

## Verify

```bash
cd frontend
bun run lint
bun run typecheck
bun run build
```

Route sweep against a running server:

```bash
cd frontend
bun run start -- -p 43173
bun ../agent/scripts/verify-routes.ts http://127.0.0.1:43173
```

## Structure

- `frontend/`: Next.js App Router, TypeScript strict, Tailwind, lucide-react, zod.
- `agent/`: evidence, route ledger, deployment notes, verification scripts.
- `context/`: agent handoff context.

## Deployment

Vercel project: `facebook-por` → `https://facebook-por.vercel.app`.
GitHub repository: `christpor/facebook-por`.
