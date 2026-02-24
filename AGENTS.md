# Agent Instructions

This project uses **bd** (beads) for issue tracking. Run `bd onboard` to get started.

## Quick Reference

```bash
bd ready              # Find available work
bd show <id>          # View issue details
bd update <id> --status in_progress  # Claim work
bd close <id>         # Complete work
bd sync               # Sync with git
```

## Branching Strategy

> **HARD RULE: NEVER commit directly to `main`.** All work — no matter how small — must happen on a feature branch and go through a PR. Before writing any code, verify you are NOT on `main` with `git branch --show-current`. If you are on `main`, create a branch first.

**One branch per epic/feature.** Never reuse a branch that has already been merged or was created for a different epic.

- **When starting work on a new Beads epic**, create a fresh branch before writing any code:
  ```bash
  git checkout main && git pull
  git checkout -b <prefix>/<short-name>
  ```
- Branch prefix by epic type:
  - `feat/` — new user-facing feature
  - `fix/` — bug fix
  - `refactor/` — internal refactor with no behavior change
  - `chore/` — tooling, deps, config
- The short name should be kebab-case and match the epic (e.g. `fix/controls-polish`, `refactor/grid-expansion`).
- **NEVER continue committing to a branch whose PR has already been merged.** Check `gh pr list --state merged` or `git log origin/main..HEAD` if unsure whether the current branch is stale.
- If the current branch is stale (merged or unrelated to the current epic), create a new branch from main before doing any work.

## Landing the Plane (Session Completion)

**Only run this workflow when the user explicitly says "land the plane".** Do NOT run it automatically after completing a task.

When triggered, complete ALL steps below. Work is NOT complete until the PR is open.

**MANDATORY WORKFLOW:**

1. **File issues for remaining work** - Create issues for anything that needs follow-up
2. **Run quality gates** (required if code changed):
   ```bash
   npm run lint && npm run test
   ```
   Both must pass before committing or opening a PR.
3. **Update issue status** - Close finished work, update in-progress items
4. **PUSH BRANCH AND OPEN PR** - This is MANDATORY:
   ```bash
   git pull --rebase origin main
   bd sync
   git push -u origin <current-branch>
   gh pr create --title "<title>" --body "<summary of changes>"
   ```
5. **Clean up** - Clear stashes
6. **Verify** - Branch pushed, PR open and URL returned to user
7. **Hand off** - Provide context for next session

**CRITICAL RULES:**

- Work is NOT complete until the PR is open and the URL is shown to the user
- NEVER commit directly to `main`
- ALWAYS run `npm run lint && npm run test` before committing — both must pass
- NEVER stop before pushing and opening the PR
- NEVER say "ready to push when you are" - YOU must push and open the PR
- If push fails, resolve and retry until it succeeds
