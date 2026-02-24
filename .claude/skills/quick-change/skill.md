---
name: quick-change
description: Use this skill for small, ad-hoc changes that don't need planning or a Beads epic — typos, config tweaks, doc updates, minor fixes. Handles the full branch → change → lint/test → commit → PR workflow.
---

Use this skill when the user asks for a small, self-contained change that is clearly scoped and needs no upfront planning. Do NOT use it for anything that requires multiple logical steps, architectural decisions, or a Beads epic.

## Step 1: Guard — verify not on main

Run `git branch --show-current`.

If the result is `main`, create a branch before touching any files:

```bash
git checkout -b <prefix>/<short-name>
```

Choose the prefix based on the change type: `fix/`, `chore/`, `refactor/`, or `feat/`. The short name should be kebab-case and describe the change (e.g. `chore/update-readme`, `fix/typo-in-controls`).

If already on a non-main feature branch that is appropriate for this change, stay on it.

## Step 2: Make the change

Implement exactly what was asked — no extras, no refactoring beyond scope.

## Step 3: Run the pre-commit gate

```bash
npm run lint && npm run test
```

If either fails, fix the errors before proceeding. Do not commit with failing lint or tests.

## Step 4: Commit

Stage only the files touched by this change and commit with a concise message:

```bash
git add <files>
git commit -m "<type>: <what changed and why>"
```

Always append the co-author trailer:
```
Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>
```

## Step 5: Push and open a PR

```bash
git push -u origin <branch>
gh pr create --title "<same as commit subject>" --body "..."
```

PR body should include:
- A one-sentence summary of what changed and why
- A short test plan checklist

Return the PR URL to the user.

## Rules

- Never commit directly to `main`
- Never skip the lint + test gate
- Keep the change strictly within scope — no opportunistic cleanup
- If the change turns out to be larger than expected, stop and suggest using `/plan-feature` instead
