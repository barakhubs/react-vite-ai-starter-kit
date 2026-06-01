---
name: react-component
description: >
  Create React components following project conventions. Use when building new UI components,
  feature modules, or pages. Triggers on: "create a component", "add component", "build a component",
  "new page", "add page", "create a form", "add a modal", "create a layout", "build a card",
  "add a section", "create a widget", "add a table".
metadata:
  priority: 5
  pathPatterns:
    - "src/components/**/*.tsx"
    - "src/pages/**/*.tsx"
user-invocable: true
---

# React Component Creator

## Decision Tree

1. Does an equivalent **shadcn/ui component** exist? → Compose from `src/components/ui/`
2. Is it a **layout shell**? → Create in `src/components/layout/`
3. Is it a **full page**? → Create in `src/pages/`
4. Is it a **reusable feature component**? → Create in `src/components/{feature-name}/`

## Basic Component Template

```tsx
import { cn } from '@/lib/utils'

interface MyComponentProps {
  className?: string
  // typed props — no `any`
}

export function MyComponent({ className }: MyComponentProps) {
  return (
    <div className={cn('', className)}>
      {/* use semantic color tokens from DESIGN.md, not hardcoded values */}
    </div>
  )
}
```

## shadcn/ui Composition Pattern

```tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface FeatureCardProps {
  title: string
  description: string
  onAction?: () => void
  className?: string
}

export function FeatureCard({ title, description, onAction, className }: FeatureCardProps) {
  return (
    <Card className={cn('card-interactive', className)}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">{description}</p>
        {onAction && <Button onClick={onAction}>Get Started</Button>}
      </CardContent>
    </Card>
  )
}
```

## Page Template

```tsx
export function MyPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold tracking-tight mb-4">Page Title</h1>
        {/* content */}
      </div>
    </div>
  )
}
```

## Adding Routes (React Router v7)

Edit `src/App.tsx`:
```tsx
const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'my-page', element: <MyPage /> },  // ← add here
    ],
  },
])
```

## Data Fetching Pattern

```tsx
import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api'

export function MyDataComponent() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['my-data'],
    queryFn: () => api.get('/endpoint').then(r => r.data),
  })

  if (isLoading) return <div className="text-muted-foreground">Loading...</div>
  if (error) return <div className="text-destructive">Error loading data</div>

  return <div>{/* render data */}</div>
}
```

## Quality Checklist

- [ ] No `any` types — proper TypeScript interfaces
- [ ] Semantic color tokens (no hardcoded hex/rgb)
- [ ] Responsive at sm: / md: / lg: breakpoints
- [ ] Dark mode works
- [ ] Keyboard accessible if interactive
- [ ] Tests in `tests/components/` for complex components
