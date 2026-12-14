# E2E Runbook: Smoke & Regression with Claude + Playwright

For QA who may not write Playwright by hand. Use VS Code + Claude Code, the repo's Playwright agents, and MCP to explore staging, plan tests, generate specs, and heal failures.

> **Note:** Locators live in `TESTING.md` — skim once so you can review what Claude proposes.

---

## What You're Building

| Suite | Tag | Folder | When It Runs | Goal |
| :--- | :--- | :--- | :--- | :--- |
| **Smoke** | `@smoke` | `e2e/smoke/` | Staging deploy gate + weekday Actions | App is up; entitled pages show chrome + some data |
| **Regression** | `@regression` | `e2e/regression/` | Nightly (staging for now) | Deeper flows (filters, date range, search, pagination...) |

**Host (interim):** `https://studio.mradarstaging.com`

---

## One-Time Setup

1. **Tools**
   * Install VS Code + Claude Code extension; open the repo root (`mr-clientapps-insights-studio/`, not only `frontend/`).
   * The Claude banner path should end in `.../mr-clientapps-insights-studio`, not `.../frontend`. Opening `frontend/` alone skips root `.mcp.json` and makes planner MCP default incorrectly.
   * Requires **Node 22+**.

2. **Deps**
   ```bash
   cd frontend && npm ci && npx playwright install chromium
   ```

3. **Secrets**
   * From 1Password: **QA - Shared Credentials** → `"Insights Studio Automation User"` (`QA_Automation_Testing`).
   * Copy `.env.local.example` → `.env.local` and set `E2E_TEST_USERNAME` / `E2E_TEST_PASSWORD`. **Never commit `.env.local`.**
   * Same keys are GitHub Actions secrets for CI. Staging usually needs no local `AUTH_SECRET` / API; local fullstack details are in `TESTING.md`.

4. **MCP**
   * Repo `.mcp.json` defines `playwright` and `playwright-test`.
   * In Claude: type `/mcp` → **Customize** → **MCP servers** → both should show **Connected**. If not, enable them; reload and confirm you're at the repo root.

Agents and the `playwright-e2e` skill live under `.claude/` at the repo root (nothing to install). See **Appendix: Agents** only if `@` typeahead is missing or Claude won't delegate.

---

## Daily Workflow (Add a Test)

Run `npm` / Playwright from `frontend/`. Talk to Claude from the repo root.

> **Agent tip:** Type `@` and pick the agent. Claude shows them as `playwright-test-planner (agent)`, etc. That matches the `name:` in `.claude/agents/*.md`. Typing by hand uses the `@agent-` prefix: `@agent-playwright-test-planner` (file = `playwright-test-planner.md`, mention = `@agent-` + that name).

Run **planner → (ask) → generator → healer** one at a time and wait for each to finish. The `playwright-e2e` skill + agent files already encode runbook rules—you don't need to paste "follow the runbook" into every message.

After the planner writes the `plan.md`, Claude asks before starting the generator so you can review the plan first.

**Browser-first:** Parent Claude should delegate immediately on `@agent-...` (no pre-Grep of `domains/`). Planner/generator open staging via MCP first; they only skim `TESTING.md` / helpers after a live snapshot. If Claude researches the UI in source for several minutes before any browser window, stop and re-prompt with `"delegate immediately; browser first."`

*(Code blocks below are prompts to paste into Claude chat—edit the `<placeholders>` first.)*

### A — Smoke vs. Regression
* **Smoke:** Is the surface alive? (heading, chart/table, nav). No brittle content.
* **Regression:** Does the interaction work? (date range, filters, search...). Still no exact news titles or spend `$`.

### B — Plan (default: planner)
Paste into Claude chat:
```text
@agent-playwright-test-planner against staging.
Plan a @regression test for: <describe the flow>.
```

Wait until the plan file exists under `frontend/specs/regression/` (or `frontend/specs/smoke/` for `@smoke`). Optional: hand-fill `specs/TEMPLATE.md` as `frontend/specs/regression/<feature>.md` (or `.../smoke/...`) and skip to **C**.

After the planner finishes, Claude should stop and ask before generating:
* **If the plan includes Recommended testids**, Claude offers both paths:
  > *Plan saved at `frontend/specs/smoke/<file>.md`. It recommends adding some `data-testid`s first. Want to (1) add those hooks (command in the plan), or (2) generate the spec anyway with role/label locators?*
* **If there are no recommended testids**:
  > *Plan saved at `frontend/specs/smoke/<file>.md`. Want me to invoke `@agent-playwright-test-generator` to write the spec under `e2e/smoke/`?*

Say yes / pick `(1)` or `(2)` (or paste the generator prompt in **C**) when you're ready.

### C — Generate
One scenario at a time (independent scenarios from the same plan may run in parallel).

Paste into Claude chat (or confirm when Claude offers to run the generator):
```text
@agent-playwright-test-generator from frontend/specs/regression/<file>.md
Generate one @regression spec under e2e/regression/.
```

Expect something like:
```ts
test.describe("...", { tag: "@regression" }, () => {
  test("...", async ({ page }) => { /* ... */ });
});
```

### D — Run Against Staging
```bash
cd frontend
npm run test:e2e:regression:staging # or test:e2e:smoke:staging

# Single file (must set BASE_URL or you hit localhost):
PLAYWRIGHT_BASE_URL=https://studio.mradarstaging.com npx playwright test e2e/regression/<file>.spec.ts
```

### E — Heal if Needed
Paste into Claude chat:
```text
@agent-playwright-test-healer fix the failing @regression tests.
```
Re-run the same command from **D**.

### F — PR
Branch from `dev` (or your e2e stack branch). Note smoke vs. regression, env, and how you ran it.

---

## Rules

1. **Locators:** `role` / `label` / `text` first; `getByTestId` only when needed (`TESTING.md`).
2. **Tags & folders:** `@smoke` → `e2e/smoke/`; `@regression` → `e2e/regression/`.
3. **Auth:** Don't reinvent login — use `auth.setup.ts` + `storageState`.
4. **Dashboards:** Use helpers in `e2e/helpers/`; skip on entitlement gate.
5. **Assertions:** No brittle asserts (headlines, `$`, row IDs) — prefer `"≥1 row"`, `"chart visible"`.
6. **Secrets:** Don't commit `.env.local` or `e2e/.auth/user.json`.
7. **Test IDs:** Missing stable hook → ask for a `data-testid` (see `test-attributes` skill).
8. **Cleanup:** If a test creates durable data (saved view, saved search, etc.), delete / revert it before the test ends (`try/finally` or `afterEach`), including on failure — keep the QA automation user's account stable. Use unique e2e names. Prefer read-only checks when create/delete is not required.

---

## Handy Commands

| Goal | Command |
| :--- | :--- |
| **Smoke → staging** | `npm run test:e2e:smoke:staging` |
| **Regression → staging** | `npm run test:e2e:regression:staging` |
| **UI mode** | `npm run test:e2e:ui` |
| **Single file → staging** | `PLAYWRIGHT_BASE_URL=https://studio.mradarstaging.com npx playwright test e2e/regression/foo.spec.ts --workers=1` |
| **Headed** | Add `--headed` |

Run from `frontend/`: `:staging` scripts set `PLAYWRIGHT_BASE_URL`; bare `npx playwright test` → `localhost`.

---

## CI

| Workflow | Suite | Trigger |
| :--- | :--- | :--- |
| `e2e-smoke.yml` | `@smoke` | Weekday schedule on `dev`; manual Run workflow (pick any branch); also post-stage deploy |
| `e2e-regression.yml` | `@regression` | Weekday schedule on `dev`; manual Run workflow (pick any branch) |

**Manual run (this PR / any branch):**
GitHub → **Actions** → `"E2E smoke (Playwright)"` or `"E2E regression (Playwright)"` → **Run workflow** → choose `work/playwright-e2e-staging-regression` (or your branch) → **Run**. That checks out the branch you selected. Nightly schedule still always checks out `dev`.

> Needs `E2E_TEST_USERNAME` / `E2E_TEST_PASSWORD` in GitHub secrets.

---

## Troubleshooting

| Symptom | Fix |
| :--- | :--- |
| **No browser / planner tools** | `/mcp` → MCP servers → enable; repo root; reload |
| **MCP controls "not available"** | Wait for Claude terminal; new session (`+`); reload window |
| **`@agent-...` missing in typeahead** | Repo root (not `frontend/` only); reload — see Appendix |
| **`test()` to be called here on `seed.spec.ts`** | Seed is fine (`npx playwright test e2e/seed.spec.ts --list` from `frontend/`). Playwright-test MCP started outside `frontend/` (Claude may ignore `cwd` in `.mcp.json`). Reconnect MCP after pulling the `bash/cd frontend` wrapper in repo-root `.mcp.json`; `/mcp` → restart `playwright-test`. |
| **Planner hits `localhost:3000` despite "against staging"** | Chat text does not set the URL. `playwright-test` MCP uses `playwright.config.ts` `baseURL`, which is `localhost` unless `PLAYWRIGHT_BASE_URL` is set. Repo `.mcp.json` now defaults that env to staging; `/mcp` → restart `playwright-test`. Also open repo root, not `frontend/` only. |
| **Login fails** | Check `E2E_TEST_*`; Cognito password user, not Google SSO |
| **Tests hit `localhost`** | Use `:staging` script or set `PLAYWRIGHT_BASE_URL` |
| **Wrong Playwright / no tests** | `npm run` or `./node_modules/.bin/playwright`, not a global install |
| **Dashboard "no access"** | Expected for some users — keep gate handling |
| **Flaky filters/menus** | Prefer `data-testid`; wait for visible; avoid `networkidle` |

---

## Example Prompts (Paste into Claude Chat)

### Plan
```text
@agent-playwright-test-planner against staging.
Plan @regression for Publisher Intel: open Filters, assert Media category, Cancel.
```

### Generate (after the plan file exists)
```text
@agent-playwright-test-generator from frontend/specs/regression/<file>.md
Generate one @regression spec under e2e/regression/.
```

### Heal
```text
@agent-playwright-test-healer fix failing @regression tests; re-run against staging.
```

### Smoke
```text
@agent-playwright-test-generator add a @smoke test under e2e/smoke/:
open News from left nav, assert News heading and ≥1 article (no titles).
```

---

## Appendix: Agents

| File | `name:` in File | Paste into Claude |
| :--- | :--- | :--- |
| `.claude/agents/playwright-test-planner.md` | `playwright-test-planner` | `@agent-playwright-test-planner` |
| `.claude/agents/playwright-test-generator.md` | `playwright-test-generator` | `@agent-playwright-test-generator` |
| `.claude/agents/playwright-test-healer.md` | `playwright-test-healer` | `@agent-playwright-test-healer` |

| Agent | Job |
| :--- | :--- |
| `playwright-test-planner` | Explore → markdown plan under `frontend/specs/smoke/` or `.../regression/` |
| `playwright-test-generator` | Plan scenario → `.spec.ts` |
| `playwright-test-healer` | Debug / fix failing specs |

* The `@agent-` prefix is Claude's mention syntax—it is not part of the filename. Identity comes from the YAML `name:` field (ours match the filenames).
* **How to invoke:** Prefer `@`-mention. Natural language (`"use playwright-test-planner..."`) often works, but Claude may answer inline instead. Don't use `claude-agent` for this workflow—you need all three agents in one session.
* **Order:** `planner` → `generator` → `healer`, foreground, one at a time. *Exception:* multiple independent scenarios from an already-saved plan can generate in parallel.
* Confirm agents loaded by typing `@` in chat. They live in `.claude/agents/` at the repo root (required so they load with root `.mcp.json`). Frontend-only skills stay under `frontend/.claude/skills/`. Docs: sub-agents.