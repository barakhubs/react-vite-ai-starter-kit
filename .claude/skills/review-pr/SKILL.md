---
name: review-pr
description: >
  Review a pull request with complexity-adaptive depth. Use when the user says "review this PR",
  "review the pull request", "check the PR", "/review-pr", or provides a GitHub PR URL/number.
  Complexity is auto-detected: simple PRs reviewed directly, complex PRs spawn multiple deep-dive agents.
---

Review pull requests with complexity-adaptive depth.

## Step 1: Get PR Details

```bash
gh pr view {number} --json title,body,files,additions,deletions,commits
gh pr diff {number}
```

## Step 2: Assess Complexity

- **Simple** (direct review): ≤5 files AND ≤100 lines changed
- **Medium** (1-2 agents): 6-15 files OR 101-500 lines
- **Complex** (3 agents): >15 files OR >500 lines OR core architecture changes

## Step 3: Review

**Simple**: Review directly. Check code quality, security, and correctness.

**Medium/Complex**: Spawn parallel deep-dive agents:
- **Code Quality agent**: conventions, patterns, maintainability, test coverage
- **Security agent**: input validation, auth, injection, data exposure
- **Architecture agent** (complex only): design patterns, performance, compatibility

## Step 4: Vision Alignment

Check: Does this PR align with the project's stated goals in README.md and AGENTS.md?

## Step 5: Report

- Complexity assessment
- Summary of changes
- Issues by severity (Critical / High / Medium / Low)
- Positive observations
- **Verdict**: Safe to merge / Merge with caution / Needs changes
- Risk level: Low / Medium / High
