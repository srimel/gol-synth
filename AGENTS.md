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

All feature work happens on a `feat/<feature_name>` branch, never directly on `main`.

- **When starting a new feature**, create a branch before writing any code:
  ```bash
  git checkout main && git pull
  git checkout -b feat/<feature_name>
  ```
- The branch name should be short and kebab-case (e.g. `feat/zoom-pan`, `feat/square-cells`).
- Commits happen on the feature branch throughout the session.

## Landing the Plane (Session Completion)

**Only run this workflow when the user explicitly says "land the plane".** Do NOT run it automatically after completing a task.

When triggered, complete ALL steps below. Work is NOT complete until the PR is open.

**MANDATORY WORKFLOW:**

1. **File issues for remaining work** - Create issues for anything that needs follow-up
2. **Run quality gates** (if code changed) - Tests, linters, builds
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
- NEVER stop before pushing and opening the PR
- NEVER say "ready to push when you are" - YOU must push and open the PR
- If push fails, resolve and retry until it succeeds

