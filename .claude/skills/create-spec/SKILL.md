---
name: create-spec
description: >
  Create a structured feature specification with self-contained task files organized into parallel
  execution waves. Use this skill when the user says "create a spec", "plan this feature", "write up
  an implementation plan", "break this into tasks", or after any planning conversation where the user
  wants to capture decisions as actionable spec files. Also use when the user says "/create-spec" or
  wants to decompose a feature into work items that agents can implement independently. This skill
  produces local spec files under specs/{feature}/ — no GitHub integration.
---

Transform a planning conversation into a structured spec for parallel agent implementation.

## Step 1: Gather Requirements

Review the entire conversation to extract:
- Feature name (kebab-case)
- User stories and acceptance criteria
- Technical constraints
- Dependencies on existing code

## Step 2: Decompose into Tasks

Break the feature into atomic tasks, each:
- Completable in one agent session (< 2 hours of work)
- Has clear acceptance criteria
- Has no ambiguity about what "done" means

## Step 3: Build Dependency Graph

Identify which tasks depend on others. Group into waves:
- **Wave 1**: Tasks with no dependencies (run in parallel)
- **Wave 2**: Tasks that depend only on Wave 1 tasks (run in parallel)
- Continue until all tasks are assigned

## Step 4: Create Spec Files

Create `specs/{feature-name}/`:

**README.md**: Overview, mermaid dependency graph, wave table with task status checkboxes

**requirements.md**: Full feature requirements and context

**action-required.md**: Manual steps the user must do (env vars, external accounts, etc.)

**tasks/task-NN-name.md** (one per task):
Each task file must be FULLY SELF-CONTAINED — an agent should implement it by reading only that file. Include:
- What to build and why
- All context from prior tasks (summarized in prose, not by reference)
- Technical details: file paths, CLI commands, code snippets, env vars needed
- Files to create or modify
- Acceptance criteria (checkable, specific)

## Step 5: Report

Summarize:
- Feature name and location (`specs/{feature-name}/`)
- Wave breakdown (Wave 1: N tasks, Wave 2: M tasks, etc.)
- Total task count
- Next step: "Run /implement-feature to start implementation"
