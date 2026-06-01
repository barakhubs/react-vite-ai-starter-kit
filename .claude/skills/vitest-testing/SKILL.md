---
name: vitest-testing
description: >
  Write tests using Vitest and React Testing Library. Use when asked to add tests, test a component,
  improve test coverage, or write test cases. Triggers on: "write tests", "add tests", "test this",
  "unit test", "integration test", "test coverage", "write test cases", "test the component",
  "add test coverage", "how do I test this".
metadata:
  priority: 5
  pathPatterns:
    - "tests/**/*.test.tsx"
    - "src/**/*.test.tsx"
    - "vitest.config.ts"
user-invocable: true
---

# Vitest + React Testing Library

Run tests: `npm run test` (watch) or `npm run test:run` (CI)

## Basic Component Test

```tsx
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { MyComponent } from '@/components/my-component'

describe('MyComponent', () => {
  it('renders with correct title', () => {
    render(<MyComponent title="Test Title" />)
    expect(screen.getByText('Test Title')).toBeInTheDocument()
  })
})
```

## User Interaction

```tsx
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'

it('calls onClick when button clicked', async () => {
  const user = userEvent.setup()
  const onClick = vi.fn()
  render(<MyButton onClick={onClick}>Click</MyButton>)
  await user.click(screen.getByRole('button', { name: 'Click' }))
  expect(onClick).toHaveBeenCalledOnce()
})
```

## With Providers Helper

Create `tests/test-utils.tsx` for reuse:
```tsx
import { render, type RenderOptions } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import type { ReactElement } from 'react'

function renderWithProviders(ui: ReactElement, options?: RenderOptions) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter>{ui}</MemoryRouter>
    </QueryClientProvider>,
    options,
  )
}

export { renderWithProviders }
```

## Mocking API Calls

```tsx
import { vi } from 'vitest'
import { api } from '@/lib/api'

vi.mock('@/lib/api')

it('displays API data', async () => {
  vi.mocked(api.get).mockResolvedValue({ data: { name: 'John' } })
  render(<UserProfile userId="1" />)
  expect(await screen.findByText('John')).toBeInTheDocument()
})
```

## Zustand Store Testing

```tsx
import { renderHook } from '@testing-library/react'
import { act } from 'react'
import { useAppStore } from '@/stores/app-store'

beforeEach(() => useAppStore.setState({ sidebarOpen: false }))

it('opens sidebar', () => {
  const { result } = renderHook(() => useAppStore())
  act(() => result.current.setSidebarOpen(true))
  expect(result.current.sidebarOpen).toBe(true)
})
```

## Query Priority (RTL Best Practices)

1. `getByRole` — most semantic (prefer this)
2. `getByLabelText` — form elements
3. `getByText` — text content
4. `getByTestId` — last resort only

Use `findBy*` for async elements, not `waitFor` + `getBy*`.

## What to Test

**Do**: User behavior, component states (loading/error/success), conditional rendering
**Don't**: Implementation details, exact CSS classes, internal state
