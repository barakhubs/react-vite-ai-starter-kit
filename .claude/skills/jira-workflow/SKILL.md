---
name: jira-workflow
description: >
  Manage Jira issues as part of the development workflow. Use when creating bug reports,
  feature requests, or task tickets in Jira; updating issue status; searching for existing issues;
  or linking code changes to Jira tickets. Triggers on: "create a jira ticket", "log this as a bug",
  "update the jira issue", "what's in the sprint", "find the jira ticket", "open a jira story",
  "move issue to in progress", "jira", "PROJ-123" (any issue key pattern).
metadata:
  priority: 6
user-invocable: true
---

# Jira Workflow Integration

Manage Jira issues directly from your development session using the Atlassian MCP.

## Prerequisites

Set these env vars in `.env` (or shell):
```
ATLASSIAN_URL=https://yourcompany.atlassian.net
ATLASSIAN_USERNAME=your-email@example.com
ATLASSIAN_API_TOKEN=your-api-token
JIRA_PROJECT_KEY=PROJ
```

Get your API token at: https://id.atlassian.com/manage-profile/security/api-tokens

---

## Common Operations

### Create a Bug Report

Use when you discover a bug during development:

```
Issue type: Bug
Summary: [short description of the bug]
Description:
  **Steps to reproduce:**
  1. ...
  2. ...

  **Expected:** ...
  **Actual:** ...

  **Environment:** Browser, OS, component affected
Priority: [Highest / High / Medium / Low]
Labels: [frontend, bug]
```

Use `jira_create_issue` MCP tool with the project key from `JIRA_PROJECT_KEY`.

### Create a Feature Story

```
Issue type: Story
Summary: As a [user], I want to [action] so that [benefit]
Description:
  **Acceptance criteria:**
  - [ ] ...
  - [ ] ...

  **Technical notes:** [relevant implementation context]
Story points: [estimate]
```

### Search for Existing Issues

Before creating, search for duplicates:
```
project = PROJ AND summary ~ "search term" AND resolution = Unresolved
```

Or search by current sprint:
```
project = PROJ AND sprint in openSprints() AND assignee = currentUser()
```

### Update Issue Status

Standard frontend workflow transitions:
| From | To | When |
|---|---|---|
| `To Do` | `In Progress` | When you start working on it |
| `In Progress` | `In Review` | When you open a PR |
| `In Review` | `Done` | When PR is merged |

Use `jira_transition_issue` to move issues between statuses.

### Link PR to Jira Issue

When opening a PR, reference the Jira issue in the branch name and PR title:
- Branch: `feat/PROJ-123-add-user-profile`
- PR title: `feat: add user profile page [PROJ-123]`
- PR body: `Closes PROJ-123`

Add a comment to the Jira issue with the PR link when created.

### Add a Comment

Use `jira_add_comment` to:
- Document decisions made during implementation
- Link to relevant PRs or code locations
- Note blockers or dependencies

---

## Workflow Integration with /checkpoint and /ship-it

When running `/checkpoint`:
1. Include the Jira issue key in the commit message: `feat(PROJ-123): add user profile`
2. Transition the issue to `In Review`

When running `/ship-it`:
1. Add a comment to the Jira issue with the PR URL
2. Transition the issue to `In Review` if not already done

---

## Sprint Management

View current sprint issues:
```
project = PROJ AND sprint in openSprints() ORDER BY priority DESC
```

View your assigned issues:
```
project = PROJ AND assignee = currentUser() AND resolution = Unresolved
```

View blockers:
```
project = PROJ AND labels = blocked AND sprint in openSprints()
```
