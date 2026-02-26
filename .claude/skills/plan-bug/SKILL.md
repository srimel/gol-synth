---
name: plan-bug
description: Plan a bug fix by clarifying the bug report, running a root cause analysis, then filing a Beads bug issue with a fix plan instead of a markdown file.
---

When the user asks you to plan or investigate a bug, follow this workflow exactly. Do NOT create a markdown plan file at any point.

## Step 1: Clarify the Bug (mandatory — do not skip)

Before any codebase research, ask the user these questions in a single message using the AskUserQuestion tool. Do not proceed until you have their answers.

Cover:
- What is the observed (broken) behavior? What do you expect instead?
- What are the exact steps to reproduce it? (Be specific — button clicks, inputs, conditions, environment)
- Is it consistently reproducible, or intermittent? If intermittent, any known triggers?
- Are there any constraints on the fix — things that must NOT change, or related areas that are off-limits?

If the user's initial description already answers some of these, only ask about the gaps. Do not re-ask things already stated clearly.

## Step 2: Root Cause Analysis

Explore the codebase to trace the bug to its source:

1. Identify the files and code paths most likely involved based on the reported symptoms.
2. Read the relevant code and trace the data/control flow to find where the behavior diverges from what's expected.
3. Look for related code that could be a contributing factor or could be broken by a fix.
4. Form a hypothesis: a clear, specific statement of *why* the bug occurs (not just *where*).

Document the root cause in a short paragraph — 2–4 sentences — covering:
- What the code does today
- Why that produces the broken behavior
- What needs to change to fix it

## Step 3: File a Beads Bug with Fix Plan

1. Create the bug issue with the root cause baked into the description:
   ```bash
   bd create --type bug --title "<concise bug title>" --description "<root cause + expected fix, 2–5 sentences>"
   ```

2. Break the fix into child tasks — one per logical unit of work:
   ```bash
   bd create --type task --title "<task>" --description "<details>" --parent <bug-id>
   ```
   Typical tasks: isolate/reproduce, implement fix, add regression test, verify edge cases.

3. If some tasks must happen before others, set dependencies:
   ```bash
   bd dep add --blocked <id> --by <id>
   ```

4. Sync to JSONL:
   ```bash
   bd sync
   ```

5. Show the user the filed bug and confirm it looks right:
   ```bash
   bd show <bug-id>
   bd children <bug-id>
   ```

## Rules

- Step 1 is mandatory — always prompt the user before any research or filing
- Never create a markdown plan file — Beads issues ARE the plan
- The root cause hypothesis must be stated before filing; do not file without it
- Bug description: root cause + what the fix will do (2–5 sentences)
- Child tasks: always include a regression test task to prevent recurrence
- If you cannot determine a root cause with confidence, say so explicitly and file an investigation task first
