---
name: ship-it
description: >
  Push current branch to GitHub and open a pull request. Use when the user says "ship it",
  "push this", "create a PR", "open a pull request", "push to GitHub", "/ship-it".
  Prerequisites: git repository with GitHub remote, gh CLI installed and authenticated.
---

Push work to GitHub and create a pull request.

## Step 1: Prerequisites Check

Verify:
- `gh auth status` — gh CLI authenticated
- `git remote -v` — GitHub remote exists
- `git status` — no uncommitted changes (stop if there are any, suggest /checkpoint first)

## Step 2: Check for Unpushed Commits

```bash
git log origin/HEAD..HEAD --oneline
```

If no unpushed commits: nothing to push, report to user.

## Step 3: Handle Branching

Get current branch and default branch:
```bash
git branch --show-current
git remote show origin | grep "HEAD branch"
```

If on default branch (main/master): create a feature branch from commit messages:
- Use conventional prefix (feat/, fix/, refactor/)
- Kebab-case, 3-5 words
- Example: `feat/add-user-profile-page`

## Step 4: Push

```bash
git push -u origin {branch-name}
```

## Step 5: Create PR

Check for existing PR first: `gh pr list --head {branch}`

If no PR exists:
```bash
gh pr create --title "title from commits" --body "$(cat <<'EOF'
## Summary
- Bullet point summary of changes

## Test plan
- [ ] Manual testing steps
- [ ] Verified in browser (light + dark mode)

🤖 Generated with Claude Code
EOF
)"
```

## Step 6: Report

Output the PR URL.
