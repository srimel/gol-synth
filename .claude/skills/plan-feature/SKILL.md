---
name: plan-feature
description: Plan a new feature by prompting the user for clarification, then filing a Beads epic with child issues instead of a markdown plan file.
---

When the user asks you to plan or start a new feature, follow this workflow exactly. Do NOT create a markdown plan file at any point.

## Step 1: Ask Clarifying Questions (mandatory — do not skip)

Before any codebase research or planning, ask the user these questions in a single message using the AskUserQuestion tool. Do not proceed until you have their answers.

Cover:
- What problem does this feature solve, or what goal does it serve?
- Are there constraints, non-goals, or things that should explicitly NOT be done?
- Any preferences on approach, libraries, or architecture?
- How should success be defined — what does "done" look like?

## Step 2: Explore the Codebase

Research the relevant parts of the codebase to understand:
- Which files will need to change
- Existing patterns, hooks, and utilities to reuse
- Any architectural decisions that affect the approach

## Step 3: File a Beads Epic with Child Issues

1. Create the epic:
   ```bash
   bd create --type epic --title "<feature name>" --description "<what + why, 1–3 sentences>"
   ```

2. Break the work into child issues — one per logical unit of work, sized to roughly one session each:
   ```bash
   bd create --type task --title "<task>" --description "<details>" --parent <epic-id>
   ```

3. If some child issues must happen before others, set dependencies:
   ```bash
   bd dep add --blocked <id> --by <id>
   ```

4. Sync to JSONL:
   ```bash
   bd sync
   ```

5. Show the user the filed epic and confirm it looks right:
   ```bash
   bd show <epic-id>
   bd children <epic-id>
   ```

## Rules

- Step 1 is mandatory — always prompt the user before any research or filing
- Never create a markdown plan file — Beads issues ARE the plan
- Epic description: concise (1–3 sentences), what + why
- Child issues: prefer more smaller issues over fewer large ones
- Use `--type task` for implementation work, `--type feature` for user-facing additions
