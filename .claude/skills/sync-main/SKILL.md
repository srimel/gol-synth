---
name: sync-main
description: Use this skill when the user says "sync main", "switch to main", "go to main", "pull main", or asks to compact and switch branches. Compacts context, switches to the main branch, and pulls latest. Pauses if there are uncommitted changes.
---

When this skill is invoked, follow these steps in order. Do not skip any step.

## Step 1: Check for uncommitted changes

Run `git status --short` using the Bash tool.

If the output is non-empty (uncommitted changes exist), use AskUserQuestion to ask:

"There are uncommitted changes. What would you like to do?"

Options:
- "Stash them (git stash) and continue"
- "I'll commit them myself — abort for now"
- "Discard them (git restore . and git clean -fd)"
- "Abort — stay on this branch"

Act on the response:
- **Stash**: Run `git stash`, then continue to Step 2.
- **Commit myself**: Tell the user to commit and re-invoke `/sync-main` when ready. Stop here.
- **Discard**: Run `git restore . && git clean -fd`, then continue to Step 2.
- **Abort**: Inform the user they remain on the current branch. Stop here.

If `git status --short` output is empty (clean working tree), proceed directly to Step 2.

## Step 2: Compact context

Run `/compact` now using the Skill tool. Then continue to Step 3.

## Step 3: Switch to main and pull

Run:

```
git checkout main && git pull
```

If anything fails, show the error and ask what the user wants to do.

## Step 4: Done

Report the result: confirm the current branch is main and whether the pull brought in new commits.
