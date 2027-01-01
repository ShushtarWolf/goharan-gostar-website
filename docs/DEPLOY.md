# GitHub Pages deploy (goharan-gostar-website)

Production site: **https://shushtarwolf.github.io/goharan-gostar-website/**

Only the workflow **`.github/workflows/deploy.yml`** publishes to the `github-pages` environment.

## Triggers

| Trigger | Branches | Notes |
|---------|----------|--------|
| `push` | `main` only | Normal production deploy after merge |
| `workflow_dispatch` | **Must be `main`** | Manual deploy; same guards as push |

There is no `schedule` deploy. Any other workflow in this repo does **not** deploy Pages.

## Guards (workflow)

1. **Main-only** — Every job has `if: github.ref == 'refs/heads/main'` plus an early step that fails if `github.ref` is not `refs/heads/main`. This blocks `workflow_dispatch` run from a feature branch (a common cause of “wrong site went live”).
2. **`version.json`** — After `npm run build`, `scripts/write-version.mjs` writes `out/version.json` (URL: `/goharan-gostar-website/version.json`) with `sha`, `ref`, `runId`, `builtAt`.
3. **Ancestry check** — Before build, the workflow fetches live `version.json`. If present, deploy commit must satisfy `git merge-base --is-ancestor <live_sha> <new_sha>` (full history checkout). Prevents publishing an older commit over a newer live site.
4. **Intentional rollback** — `workflow_dispatch` inputs `allow_rollback` (default `false`) and `rollback_reason`. If rollback is allowed, ancestry check is skipped and the reason is logged prominently. `rollback_reason` is required when `allow_rollback` is true.
5. **Post-deploy smoke test** — `scripts/pages-smoke-test.sh` polls live `version.json` until `sha` matches, then checks HTTP 200 + content markers on `/fa/`, `/fa/articles/`, a PVA product page, and the PVA article.

## Local build (matches CI)

```bash
GITHUB_PAGES=true npm run build
cat out/version.json
```

## Rollback procedure (intentional)

1. Identify the **target commit** on `main` (must exist on `main`; do not deploy arbitrary branches).
2. Actions → **Deploy to GitHub Pages** → **Run workflow** on branch **`main`**.
3. Set **`allow_rollback`** = true and fill **`rollback_reason`** (e.g. incident ticket / what broke).
4. Confirm smoke tests pass and `version.json` shows the expected `sha`.

Prefer **forward fix** (new commit on `main`) whenever possible so ancestry checks stay green on normal deploys.

## Suggested branch protection for `main`

Apply in **GitHub → Settings → Branches** (documentation only — not enforced by this repo’s files):

- Require a pull request before merging (1+ approvals as you prefer).
- Require status checks to pass (add required checks for `build` / `verify` from the deploy workflow once this PR is merged).
- **Do not allow bypassing the above settings** for admins (optional but recommended).
- **Block force pushes** and **block branch deletion**.
- Under **Environments → `github-pages`**, restrict deployment branches to **`main`** only (complements workflow `if` guards).

## Auditing live vs GitHub

- Live provenance: `curl -sS https://shushtarwolf.github.io/goharan-gostar-website/version.json`
- Last successful deploy SHA: Actions tab → **Deploy to GitHub Pages** → latest green run → commit.
- `Last-Modified` on static assets should be close to that run’s finish time (CDN may lag slightly).