# facebook-por route ledger

## Evidence state (2026-12-19)
- `agent/evidence/crawl-state.json`: root `https://www.facebook.com/` = `excluded`, reason `robots.txt`.
- `facebook.com/robots.txt`: `User-agent: * Disallow: /`; automated data collection prohibited without express written permission.
- clone-use capture: 0 captured, 1 excluded, 0 failed. Do not bypass. No page copy was scraped.

## Build boundary (approved plan)
- `public-capture`: would require allowed evidence; none available. Public-facing login/registration/recover/help/legal UIs are built as **reconstruction shells** using generic interface labels only (no scraped FB-private copy claimed).
- `auth-shell`: logged-in surfaces. Real responsive UI shell + explicit "Sign-in required / not publicly capturable" notice. No private data invented.
- `alias`: routes that redirect to a canonical surface.

All routes below exist in the Next.js app (or dynamic handler) and are reachable. Auth-gated rows are not represented as captured Facebook content.

## Public / entry routes
| local route | source | status | evidence |
|---|---|---|---|
| `/` | https://www.facebook.com/ | reconstruction-shell | robots excluded |
| `/login` | facebook.com/login | reconstruction-shell | robots excluded |
| `/reg` | facebook.com/reg | reconstruction-shell | robots excluded |
| `/recover` | facebook.com/recover/initiate | reconstruction-shell | robots excluded |
| `/help` | facebook.com/help | reconstruction-shell | robots excluded |
| `/help/[slug]` | facebook.com/help/* | reconstruction-shell | robots excluded |
| `/privacy` | facebook.com/privacy/policy | reconstruction-shell | robots excluded |
| `/policies` | facebook.com/policies | reconstruction-shell | robots excluded |
| `/policies/[slug]` | facebook.com/policies/* | reconstruction-shell | robots excluded |
| `/terms` | facebook.com/terms.php | reconstruction-shell | robots excluded |

## App surfaces (auth-gated in source)
| local route | source | status | evidence |
|---|---|---|---|
| `/feed` | facebook.com (logged-in home) | auth-shell | not publicly capturable |
| `/watch` | facebook.com/watch | auth-shell | not publicly capturable |
| `/marketplace` | facebook.com/marketplace | auth-shell | not publicly capturable |
| `/groups` | facebook.com/groups | auth-shell | not publicly capturable |
| `/groups/[id]` | facebook.com/groups/* | auth-shell | not publicly capturable |
| `/profile/[username]` | facebook.com/* | auth-shell | not publicly capturable |
| `/friends` | facebook.com/friends | auth-shell | not publicly capturable |
| `/messages` | facebook.com/messages | auth-shell | not publicly capturable |
| `/messages/[thread]` | facebook.com/messages/* | auth-shell | not publicly capturable |
| `/notifications` | facebook.com/notifications | auth-shell | not publicly capturable |
| `/search` | facebook.com/search | auth-shell | not publicly capturable |
| `/bookmarks` | facebook.com/bookmarks | auth-shell | not publicly capturable |
| `/events` | facebook.com/events | auth-shell | not publicly capturable |
| `/pages/[username]` | facebook.com/*/ | auth-shell | not publicly capturable |
| `/gaming` | facebook.com/gaming | auth-shell | not publicly capturable |
| `/stories` | facebook.com/stories | auth-shell | not publicly capturable |
| `/reels` | facebook.com/reels | auth-shell | not publicly capturable |
| `/settings` | facebook.com/settings | auth-shell | not publicly capturable |
| `/settings/[section]` | facebook.com/settings/* | auth-shell | not publicly capturable |

## Aliases
| from | to | status |
|---|---|---|
| `/home` | `/feed` | alias |
| `/me` | `/profile/me` | alias |
| `/policies/privacy-policy` | `/privacy` | alias |
