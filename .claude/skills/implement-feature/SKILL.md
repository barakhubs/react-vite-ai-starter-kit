---
name: implement-feature
description: >
  Orchestrate parallel implementation of a feature spec created by /create-spec. Use when the user
  says "implement this feature", "implement the spec", "start building", "/implement-feature", or
  after /create-spec has created the spec files. Reads specs/{feature}/ and dispatches coder agents
  wave-by-wave with code review gates between waves.
---

Orchestrate parallel implementation of a spec. You are the coordinator — you never write code directly.

## Step 1: Load the Spec

Read `specs/{feature}/README.md` to understand:
- Task list and current status (check checkboxes)
- Wave breakdown
- Which wave to start with (first wave with incomplete tasks)

## Step 2: Prepare the Wave

For the current wave:
- List all incomplete tasks
- Read each task file to understand what they build
- Check for file overlap (two tasks modifying the same file = serialize them)

## Step 3: Dispatch Coder Agents

For tasks with no file overlap: spawn all as parallel agents using `subagent_type: "coder"`.
For overlapping tasks: run sequentially.

Each coder agent receives the full content of its task file as the prompt.

## Step 4: Code Review Gate

After all agents in the wave complete:
- Spawn a `code-review` agent to review ALL changes from this wave
- If review finds critical/high issues: spawn a coder agent to fix them
- Max 3 fix cycles per wave. If still failing after 3: stop and report to user.

## Step 5: Update Spec & Commit

- Update task checkboxes in `specs/{feature}/README.md`
- Run `git add -A && git commit -m "feat: complete wave N of {feature}"`

## Step 6: Continue or Finish

- If more waves remain: go to Step 2 for the next wave
- If all waves complete: run final integration review, report completion

## Important Rules

- You are the orchestrator. Never implement code yourself.
- Always read the task file before spawning the agent (include full context in the prompt)
- Never skip the code review gate
- Track progress in the spec README checkboxes
