# React + Vite Starter Kit

An AI-first, production-ready React+Vite frontend boilerplate with full Claude Code workflow integration.

## What's Included

| Category | Tools |
|---|---|
| Framework | React 19 + TypeScript |
| Build | Vite 6 |
| Styling | Tailwind CSS v4 + shadcn/ui (new-york) |
| Routing | React Router v7 |
| Server State | TanStack Query v5 |
| Global State | Zustand v5 |
| HTTP | Axios |
| Validation | Zod + React Hook Form |
| Icons | Lucide React |
| Toasts | Sonner |
| Dark Mode | next-themes |
| Testing | Vitest + React Testing Library |
| Design MCP | Figma (via figma-developer-mcp) |
| Project Tracking | Jira (via @sooperset/mcp-atlassian) |
| Linting | ESLint + Prettier |

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
├── components/
│   ├── ui/          # shadcn/ui components (don't edit directly)
│   └── layout/      # AppLayout, SiteHeader, SiteFooter
├── hooks/           # Custom React hooks
├── lib/
│   ├── utils.ts     # cn() utility
│   ├── api.ts       # Axios instance
│   └── query-client.ts
├── pages/           # Route pages
├── stores/          # Zustand stores
├── types/           # Shared TypeScript types
├── App.tsx          # Router + providers
├── main.tsx         # Entry point
└── index.css        # Tailwind v4 + design tokens
```

## Agentic Workflow

This project is optimized for AI-assisted development with Claude Code.

### Planning a Feature

1. Switch to **plan mode** (Shift+Tab in Claude Code)
2. Describe your feature in plain language
3. Claude will ask clarifying questions and propose a plan
4. Approve the plan to begin implementation

### Implementing a Feature

For large features, use the spec workflow:

```
/create-spec    → Breaks feature into parallel tasks
/implement-feature → Executes spec wave-by-wave with review gates
```

### Committing and Shipping

```
/checkpoint     → Commit with quality gates (lint + typecheck + build + test)
/ship-it        → Push to GitHub and open a PR
/review-pr      → Review a PR with complexity-adaptive depth
```

## Jira Workflow

To connect Jira to your project:

1. **Get your Atlassian API token**: Go to [Atlassian account security](https://id.atlassian.com/manage-profile/security/api-tokens)
2. **Set env vars** in `.env`:
   ```
   ATLASSIAN_URL=https://yourcompany.atlassian.net
   ATLASSIAN_USERNAME=your-email@example.com
   ATLASSIAN_API_TOKEN=your-token
   JIRA_PROJECT_KEY=PROJ
   ```
3. **Create issues from chat**: "Create a Jira bug for the navbar overflow issue"
4. **Push a spec to Jira**: After `/create-spec`, run `/spec-to-jira` to create Epic → Stories → Subtasks
5. **Update status as you work**: "Move PROJ-123 to In Progress" / "Transition this ticket to In Review"

**Branch naming with Jira keys**: `feat/PROJ-123-add-user-profile` — Jira auto-links these to the issue.

## Figma Design Workflow

Uses the **official Figma MCP plugin** — no API token needed if it's authenticated globally on your machine.

**Figma → Code** (implement a design as React):
```
"Implement this Figma design: figma.com/design/..."
"Convert this component to React: [figma url]"
```

**Code → Figma** (push a component or page into Figma):
```
"Push this component to Figma"
"Generate a Figma design for the home page"
```

Claude reads design context, variables, and screenshots from Figma, maps everything to the project's design system tokens, and generates production-ready React components. Use the `/figma-to-code` skill for the full workflow.

## Adding UI Components

```bash
npx shadcn@latest add [component-name]
```

Available components: [shadcn/ui components](https://ui.shadcn.com/docs/components)

## Design System

See [DESIGN.md](./DESIGN.md) for the complete design system reference:
- Color tokens (oklch, light/dark)
- Typography scale
- Spacing patterns
- Component conventions
- Layout patterns

## Adding Routes

Edit `src/App.tsx`:

```tsx
const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },  // ← add here
    ],
  },
])
```

## Adding Zustand Stores

Create a new file in `src/stores/`:

```typescript
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

interface MyState {
  count: number
  increment: () => void
}

export const useMyStore = create<MyState>()(
  devtools((set) => ({
    count: 0,
    increment: () => set((s) => ({ count: s.count + 1 })),
  }))
)
```

## Testing

```bash
npm run test          # Watch mode
npm run test:run      # Single run (CI)
npm run coverage      # With coverage report
```

Tests live in `tests/`. See `/vitest-testing` skill for patterns.

## Quality Checks

Run before committing:

```bash
npm run lint        # ESLint
npm run typecheck   # TypeScript
npm run build       # Vite production build
npm run test:run    # Vitest
```

Or use `/checkpoint` to run all checks and commit automatically.

## Deployment

```bash
npm run build    # Outputs to dist/
```

The `dist/` folder is a static SPA. Deploy to:
- **Vercel**: `vercel deploy`
- **Netlify**: Drag & drop `dist/`
- **GitHub Pages**: Use `gh-pages` package

For SPAs, configure your host to redirect all routes to `index.html`.

## Claude Code Skills

| Skill | Usage |
|---|---|
| `/react-component` | Create a React component or page |
| `/figma-to-code` | Convert a Figma design to React |
| `/vitest-testing` | Write Vitest + RTL tests |
| `/checkpoint` | Commit with quality gates |
| `/create-spec` | Plan a feature into parallel tasks |
| `/implement-feature` | Execute a spec with parallel agents |
| `/ship-it` | Push to GitHub + open PR |
| `/review-pr` | Review a PR with adaptive depth |
| `/security-scanner` | OWASP Top 10 security audit |
| `/frontend-design` | Create distinctive UI |
| `/jira-workflow` | Create, search, and update Jira issues |
| `/spec-to-jira` | Convert spec files to Jira Epic → Stories → Subtasks |
| `/figma-to-code` | Implement a Figma design as React components |
| `/figma-use` | **Load first** before any write operation to Figma |
| `/figma-generate-design` | Push a page/layout from code into Figma |
| `/figma-code-connect` | Map Figma components to code components |
| `/figma-generate-library` | Build/update a design system in Figma |

## Environment Variables

Copy `.env.example` to `.env` and fill in values:

```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL |
| `FIGMA_API_TOKEN` | Figma API token for design workflow |
| `ATLASSIAN_URL` | Atlassian instance URL (e.g. `https://company.atlassian.net`) |
| `ATLASSIAN_USERNAME` | Atlassian account email |
| `ATLASSIAN_API_TOKEN` | Atlassian API token for Jira MCP |
| `JIRA_PROJECT_KEY` | Default Jira project key (e.g. `PROJ`) |
