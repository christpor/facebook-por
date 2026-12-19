# facebook-por

Educational, non-affiliated UI reconstruction of Facebook public-facing and app-style surfaces. It provides 31 local route paths: login, registration, recovery, help, privacy, policies, terms, feed, watch, marketplace, groups, profile, friends, messages, notifications, search, bookmarks, events, pages, gaming, stories, reels, and settings.

The project solves a common clone failure: inventing private pages from memory. Facebook's `robots.txt` disallows automated collection, so the public capture recorded the root as excluded with zero captured pages. Instead of bypassing that restriction, every route is recorded in [agent/route-ledger.md](./agent/route-ledger.md) with an evidence status, and auth-gated surfaces render as responsive shells with explicit sign-in notices.

Built with Next.js 15.5.31, React 19.1.0, Tailwind CSS, lucide-react, and zod. Local development uses Bun. Production is deployed on Vercel at `https://facebook-por.vercel.app`.

## Quick Start

<details>
<summary>Local setup with Bun</summary>

```bash
cd frontend
bun install
bun run dev
```

</details>

Boot: open `http://localhost:3000`. The root redirects to `/login`. Submitting the login form opens `/feed` in demo mode after validation; no real account or backend is used.

<details>
<summary>Deploy to the existing Vercel project</summary>

```bash
cd frontend
NO_UPDATE_NOTIFIER=1 vercel --yes
NO_UPDATE_NOTIFIER=1 vercel --prod --yes
```

</details>

Use the Vercel steps only after CLI auth and project linking are ready. Deployment details and rollback command are in [agent/notes/deploy.md](./agent/notes/deploy.md).

## Why This Exists

### 1. Invented inner pages

Problem: clone projects often fill unseen authenticated routes with guessed copy and fake data.

Fix: [agent/route-ledger.md](./agent/route-ledger.md) records every built path and its status. [frontend/src/data/routes.ts](./frontend/src/data/routes.ts) keeps the route inventory in code. Auth-gated pages use [SurfaceShell](./frontend/src/components/common/SurfaceShell.tsx), which states that private content is not publicly capturable.

### 2. Scraping past access restrictions

Problem: automated collection tools treat blocks as obstacles to work around.

Fix: [agent/evidence/crawl-state.json](./agent/evidence/crawl-state.json) preserves the robots exclusion. No login bypass, forged agent, or workaround is used.

### 3. Desktop-only reconstruction

Problem: many clones look correct at one width and break on phones.

Fix: [AppShell](./frontend/src/components/common/AppShell.tsx) provides desktop navigation, a mobile drawer with `data-lenis-prevent`, and a bottom tab bar. Tokens are isolated in [tokens.css](./frontend/src/styles/tokens.css).

### 4. Deploy without route proof

Problem: a successful build does not prove that routes are reachable after deployment.

Fix: [verify-routes.ts](./agent/scripts/verify-routes.ts) checks all 31 paths against a running server. Results are recorded in [agent/notes/verify.md](./agent/notes/verify.md) for both local and production.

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

- `frontend/`: Next.js App Router application.
- `agent/`: evidence, route ledger, verification scripts, and deployment notes.
- `context/`: agent handoff context.
- `.learnings/`: local learning entries.

## Reference

<details>
<summary>Files and scripts</summary>

- [frontend/package.json](./frontend/package.json) - verified scripts and dependencies.
- [frontend/next.config.ts](./frontend/next.config.ts) - Next.js config.
- [frontend/tailwind.config.ts](./frontend/tailwind.config.ts) - Tailwind theme tokens.
- [frontend/src/app](./frontend/src/app) - route tree.
- [frontend/src/data/routes.ts](./frontend/src/data/routes.ts) - route inventory.
- [frontend/src/components/common/AppShell.tsx](./frontend/src/components/common/AppShell.tsx) - shared responsive shell.
- [frontend/src/components/common/AuthShell.tsx](./frontend/src/components/common/AuthShell.tsx) - login-style shell.
- [frontend/src/components/common/PublicPageShell.tsx](./frontend/src/components/common/PublicPageShell.tsx) - legal and help shell.
- [frontend/src/features/auth](./frontend/src/features/auth) - login, registration, and recovery forms.
- [frontend/src/features/feed](./frontend/src/features/feed) - feed view and post cards.
- [agent/route-ledger.md](./agent/route-ledger.md) - route truth and evidence status.
- [agent/evidence/crawl-state.json](./agent/evidence/crawl-state.json) - public capture state.
- [agent/scripts/verify-routes.ts](./agent/scripts/verify-routes.ts) - route sweep script.
- [agent/notes/verify.md](./agent/notes/verify.md) - verification record.
- [agent/notes/deploy.md](./agent/notes/deploy.md) - deployment record and rollback command.
- [context/AGENT.md](./context/AGENT.md) - agent handoff context.
- [AGENTS.md](./AGENTS.md) - repository agent rules.
- [TODO.md](./TODO.md) - task history.

</details>

## Deployment

GitHub: `https://github.com/christpor/facebook-por`

Vercel: `https://facebook-por.vercel.app`

This project is an educational reconstruction. It is not affiliated with Meta or Facebook.

## License

MIT. See [LICENSE](./LICENSE).
