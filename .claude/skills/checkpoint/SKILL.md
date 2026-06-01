---
name: checkpoint
description: >
  Create a comprehensive checkpoint commit with detailed analysis of all changes. Use this skill when
  the user says "checkpoint", "commit everything", "save my progress", "create a commit", or wants to
  stage and commit all current changes with a well-crafted message. Also use when the user says
  "/checkpoint" or asks to snapshot current work. This skill stages all changes and creates a
  descriptive commit — it does not push.
---

Create a comprehensive checkpoint commit. Run quality gates before committing.

## Step 1: Understand the Changes

Run in parallel:
- `git status` — see all untracked/modified files
- `git diff` — see all unstaged changes
- `git log --oneline -10` — see recent commits for message style

## Step 2: Run Quality Gates

Run ALL of these. Fix any failures before proceeding:

```bash
npm run lint
npm run typecheck
npm run build
npm run test:run
```

If any fail: fix the issues, then re-run. Do not commit with failing checks.

## Step 3: Stage All Changes

```bash
git add -A
```

## Step 4: Craft Commit Message

- Imperative mood ("Add feature" not "Added feature")
- Conventional prefix: `feat:`, `fix:`, `refactor:`, `docs:`, `chore:`, `test:`
- First line: 50 chars max
- Body (optional): explain WHY, not what

## Step 5: Commit

```bash
git commit -m "$(cat <<'EOF'
feat: add user profile page with avatar upload

Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>
EOF
)"
```

## Step 6: Report

Report: commit hash, files changed, insertions/deletions.
