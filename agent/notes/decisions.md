# Decisions — facebook-por

## 2026-12-19 Scope gate
- User gave `GO` after stress-tested plan. Execution authorized.
- Parity boundary (evidence-safe): capture all discoverable PUBLIC facebook.com routes via clone-use (no auth bypass). Build all major Facebook surfaces as responsive desktop+mobile routes/shells. Auth-gated/private routes are listed in route ledger and rendered as explicit sign-in-required/unverified shells; no fabricated private copy/data.
- Repo was created private by default, then changed to public after user confirmation so the repo URL is directly accessible.
- Names: local `/home/christ/facebook-por`, GitHub `christpor/facebook-por`, Vercel `facebook-por` (`facebook-por.vercel.app`).

## Risks
- Facebook blocks/limits anonymous crawl; SPA content may be minimal. Record blocked routes, do not bypass.
- RAM 7.6GB total / ~3.2GB available: avoid parallel heavy installs; cap Node memory.
