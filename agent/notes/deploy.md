# Deployment — facebook-por

## 2026-12-19

- GitHub: https://github.com/christpor/facebook-por (public)
- Vercel project: `facebook-por` (personal scope `porkh377-2742s-projects`)
- Production: https://facebook-por.vercel.app
- Preview smoke: https://facebook-g48nptz7p-porkh377-2742s-projects.vercel.app
- Production deployment host: https://facebook-asz7pu8jq-porkh377-2742s-projects.vercel.app
- Demo login/font deployment host: https://facebook-ra2ofaiwg-porkh377-2742s-projects.vercel.app
- Demo login/font commit: `ad71447`

## Protocol followed
- `bun run build`, `bun run lint`, `bun run typecheck`: PASS locally.
- Draft preview deployed first; `verify-routes.ts` PASS (checked=31 failed=0).
- Production promoted with `vercel --prod --yes`; `verify-routes.ts` PASS on `https://facebook-por.vercel.app` (checked=31 failed=0).
- Demo login/font production promoted from `ad71447`; local build/font/routes PASS; production alias font HTTP 200, login copy present, and `verify-routes.ts` PASS (checked=31 failed=0).
- No secrets printed or committed. `.env.local` and `.vercel` are gitignored (verified via `git check-ignore -v`).

## CLI commands used
```bash
cd /home/christ/facebook-por/frontend
NO_UPDATE_NOTIFIER=1 vercel --yes
NO_UPDATE_NOTIFIER=1 vercel --prod --yes
```

## Rollback
```bash
cd /home/christ/facebook-por/frontend
NO_UPDATE_NOTIFIER=1 vercel rollback https://facebook-ra2ofaiwg-porkh377-2742s-projects.vercel.app --yes
```

## Notes
- Vercel Git connection was not available because the GitHub Login Connection is missing (`400` during `vercel link`); source was pushed with `gh`/`git`, deployment was performed via Vercel CLI. Auto-deploy-on-push is therefore not configured yet.
- Next.js was upgraded from 15.3.2 to 15.5.31 after Vercel blocked the vulnerable version during deploy.
