---
name: spec-to-jira
description: >
  Convert a feature spec (created by /create-spec) into a Jira Epic with Stories and Subtasks.
  Use when you want to track a planned feature in Jira, push spec tasks to the backlog,
  or sync your spec files with the Jira project board. Triggers on: "push spec to jira",
  "create jira tickets from spec", "sync spec with jira", "spec to backlog", "create jira epic",
  "add this feature to jira", "/spec-to-jira".
metadata:
  priority: 6
user-invocable: true
---

# Spec to Jira Workflow

Convert a feature spec (output of `/create-spec`) into a complete Jira Epic → Stories → Subtasks hierarchy.

## Prerequisites

1. A spec must exist at `specs/{feature-name}/` (run `/create-spec` first if not)
2. Atlassian env vars must be set: `ATLASSIAN_URL`, `ATLASSIAN_USERNAME`, `ATLASSIAN_API_TOKEN`, `JIRA_PROJECT_KEY`

---

## Step 1: Read the Spec

Read these files:
- `specs/{feature}/README.md` — overview, wave table, task list
- `specs/{feature}/requirements.md` — full requirements context

## Step 2: Create the Epic

Create one Jira Epic for the entire feature:

```
Issue type: Epic
Summary: [Feature name from spec README]
Epic name: [Same as summary, shorter]
Description:
  [Requirements overview from requirements.md]

  **Implementation waves:**
  - Wave 1 (N tasks): [brief description]
  - Wave 2 (N tasks): [brief description]

  **Spec location:** specs/{feature-name}/
Labels: [frontend, epic]
```

## Step 3: Create Stories per Wave

Create one Story per wave, linked to the Epic:

```
Issue type: Story
Summary: Wave {N}: {wave description}
Parent: {Epic key}
Description:
  **Tasks in this wave (run in parallel):**
  - task-01: [task name]
  - task-02: [task name]

  **Dependencies:** [what this wave depends on]
  **Deliverables:** [what this wave produces]
```

## Step 4: Create Subtasks per Task

For each task file in the spec, create a Subtask under its wave Story:

```
Issue type: Subtask
Summary: {task name from task-NN-name.md}
Parent: {Story key for this wave}
Description:
  [Full acceptance criteria from task file]

  **Files to create/modify:**
  - src/components/...
  - src/pages/...

  **Spec file:** specs/{feature}/tasks/task-NN-name.md
Story points: [estimate based on task complexity]
```

## Step 5: Report

Output a summary table:
```
Epic:   PROJ-100 — Feature Name
Wave 1: PROJ-101 (Story)
  ├── PROJ-102 — task-01-name (Subtask)
  └── PROJ-103 — task-02-name (Subtask)
Wave 2: PROJ-104 (Story)
  └── PROJ-105 — task-03-name (Subtask)
```

## Complexity Estimation Guide

| Task characteristics | Story points |
|---|---|
| Single component, no state | 1 |
| Component with local state/hooks | 2 |
| Component with API integration | 3 |
| New page with routing | 3 |
| Complex feature with multiple components | 5 |
| New Zustand store + API integration | 5 |
| Full feature (page + components + API + tests) | 8 |

## Reverse Sync: Jira → Spec

When Jira stories get updated (priorities change, scope changes), update the spec:
1. Read the Jira epic and its stories
2. Compare with `specs/{feature}/README.md`
3. Update task priorities or wave order if needed
4. Note any scope changes in `specs/{feature}/requirements.md`
