import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { MemoryRouter } from 'react-router'
import { HomePage } from '@/pages/home'

describe('HomePage', () => {
  it('renders the hero title', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    )
    expect(screen.getByText('React + Vite Starter')).toBeInTheDocument()
  })

  it('renders feature cards', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    )
    expect(screen.getByText('React 19 + Vite')).toBeInTheDocument()
    expect(screen.getByText('shadcn/ui + Tailwind v4')).toBeInTheDocument()
    expect(screen.getByText('AI-first workflow')).toBeInTheDocument()
  })
})
