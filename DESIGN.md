# Design System

This document defines the visual design system for the project. All new components and pages **must** follow these tokens, patterns, and conventions.

---

## Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4 (CSS-first config via `@theme inline` in `src/index.css` — no `tailwind.config.ts`)
- **Components:** shadcn/ui (new-york style, neutral base, `rsc: false` for Vite)
- **Icons:** Lucide React
- **Fonts:** System font stack (add custom fonts via CSS `@import` in `src/index.css`)
- **Dark mode:** next-themes (class-based, system default)
- **Utilities:** `cn()` from `@/lib/utils` (clsx + tailwind-merge)

---

## Colors

All values use the **oklch** color space. Colors are defined as CSS custom properties in `src/index.css` and bridged to Tailwind via `@theme inline`.

### Semantic Tokens

| Token | Light | Dark | Usage |
|---|---|---|---|
| `background` | `oklch(1 0 0)` | `oklch(0.141 0.005 285.823)` | Page background |
| `foreground` | `oklch(0.141 0.005 285.823)` | `oklch(0.985 0 0)` | Primary text |
| `primary` | `oklch(0.21 0.034 270)` | `oklch(0.92 0.02 270)` | Buttons, links, accents |
| `primary-foreground` | `oklch(0.985 0 0)` | `oklch(0.21 0.006 285.885)` | Text on primary |
| `secondary` | `oklch(0.967 0.001 286.375)` | `oklch(0.274 0.006 286.033)` | Secondary buttons, subtle bg |
| `secondary-foreground` | `oklch(0.21 0.006 285.885)` | `oklch(0.985 0 0)` | Text on secondary |
| `muted` | `oklch(0.967 0.001 286.375)` | `oklch(0.274 0.006 286.033)` | Subdued backgrounds |
| `muted-foreground` | `oklch(0.552 0.016 285.938)` | `oklch(0.705 0.015 286.067)` | Subdued text, placeholders |
| `accent` | `oklch(0.96 0.012 270)` | `oklch(0.28 0.018 270)` | Hover backgrounds, highlights |
| `accent-foreground` | `oklch(0.21 0.006 285.885)` | `oklch(0.985 0 0)` | Text on accent |
| `destructive` | `oklch(0.577 0.245 27.325)` | `oklch(0.704 0.191 22.216)` | Error states, delete actions |
| `card` | `oklch(1 0 0)` | `oklch(0.21 0.006 285.885)` | Card backgrounds |
| `card-foreground` | `oklch(0.141 0.005 285.823)` | `oklch(0.985 0 0)` | Card text |
| `border` | `oklch(0.92 0.004 286.32)` | `oklch(1 0 0 / 10%)` | Borders, dividers |
| `input` | `oklch(0.92 0.004 286.32)` | `oklch(1 0 0 / 15%)` | Input borders |
| `ring` | `oklch(0.705 0.06 270)` | `oklch(0.552 0.05 270)` | Focus rings |

### Ad-hoc Status Colors

- **Success:** `text-green-600` / `dark:text-green-400`, `bg-green-500`
- **Error:** `text-red-600`, `text-destructive`

---

## Typography

### Font Stack

Default: system font stack applied via `font-sans`. To add a custom font, install via `@fontsource/{font-name}` and import in `src/index.css`.

### Type Scale

| Class | Size | Usage |
|---|---|---|
| `text-xs` | 12px | Timestamps, shortcuts, helper text |
| `text-sm` | 14px | Descriptions, labels, body copy |
| `text-base` | 16px | Base text, inputs |
| `text-lg` | 18px | Dialog titles, sub-headings |
| `text-xl` | 20px | Section titles, header logo |
| `text-2xl` | 24px | Page titles, card titles |
| `text-3xl` | 30px | Dashboard/profile headings |
| `text-4xl` | 36px | Large display text |
| `text-5xl` | 48px | Hero title |

### Font Weights

| Class | Weight | Usage |
|---|---|---|
| `font-medium` | 500 | Buttons, labels, nav items |
| `font-semibold` | 600 | Card titles, section headings, badges |
| `font-bold` | 700 | Page titles, hero heading |

---

## Spacing

### Container Pattern

```
container mx-auto px-4
```

### Max Widths

| Class | Value | Usage |
|---|---|---|
| `max-w-sm` | 24rem | Auth forms |
| `max-w-md` | 28rem | Login/register cards, error pages |
| `max-w-lg` | 32rem | Dialog content |
| `max-w-2xl` | 42rem | Large dialogs |
| `max-w-4xl` | 56rem | Main content pages |

### Vertical Spacing (space-y)

| Class | Usage |
|---|---|
| `space-y-2` | Form field groups, small stacks |
| `space-y-4` | Form sections, dialog content |
| `space-y-6` | Card content sections |
| `space-y-8` | Page-level sections |

### Page Vertical Padding

| Class | Usage |
|---|---|
| `py-8` | Standard content pages |
| `py-12` | Home/dashboard pages |
| `py-16` | Error/not-found pages |

---

## Border Radius

| Token | Value | Class |
|---|---|---|
| `--radius` | `0.625rem` (10px) | Base |
| `--radius-sm` | `6px` | `rounded-sm` |
| `--radius-md` | `8px` | `rounded-md` |
| `--radius-lg` | `10px` | `rounded-lg` |
| `--radius-xl` | `14px` | `rounded-xl` |
| — | 9999px | `rounded-full` |

**Usage:**
- `rounded-md` — Buttons, inputs, textarea, code blocks
- `rounded-lg` — Cards, dialogs, chat bubbles
- `rounded-xl` — Hero logo container
- `rounded-full` — Badges, avatars

---

## Shadows

| Class | Usage |
|---|---|
| `shadow-xs` | Inputs, secondary/outline buttons |
| `shadow-sm` | Card base |
| `shadow-md` | Card hover, dropdown content |
| `shadow-lg` | Dialogs |

---

## Animations

### Custom Keyframes (in `src/index.css`)

| Class | Effect | Duration |
|---|---|---|
| `animate-fade-in` | Opacity 0→1 | 0.3s ease-out |
| `animate-fade-up` | Opacity 0→1 + translateY(8px→0) | 0.4s ease-out |
| `animate-scale-in` | Opacity 0→1 + scale(0.97→1) | 0.2s ease-out |

### Transition Classes

| Class | Usage |
|---|---|
| `transition-colors` | Links, hover color changes |
| `transition-all duration-200` | Card interactive hover, buttons |

### Utility Classes (in `src/index.css`)

```css
.card-interactive {
  @apply transition-all duration-200 ease-out;
}
.card-interactive:hover {
  @apply shadow-md -translate-y-0.5;
}

.auth-bg {
  background-image: radial-gradient(circle at 50% 0%, var(--accent) 0%, transparent 50%);
}
```

---

## Layout

### Root Structure

```tsx
// src/components/layout/app-layout.tsx
<div className="antialiased min-h-screen flex flex-col">
  <SiteHeader />
  <main id="main-content" className="flex-1">
    <Outlet />  {/* React Router v7 Outlet */}
  </main>
  <SiteFooter />
</div>
```

The `<Toaster />` and `<ReactQueryDevtools />` live in `src/App.tsx` at the provider level.

### Page Layout Patterns

**Standard content pages:**
```tsx
<div className="container mx-auto px-4 py-8">
  <div className="max-w-4xl mx-auto">
    {/* content */}
  </div>
</div>
```

**Auth/centered pages:**
```tsx
<div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4">
  <Card className="w-full max-w-md">
    {/* form content */}
  </Card>
</div>
```

**Error/not-found pages:**
```tsx
<div className="container mx-auto px-4 py-16">
  <div className="max-w-md mx-auto text-center">
    {/* error content */}
  </div>
</div>
```

### Grid Patterns

| Pattern | Usage |
|---|---|
| `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6` | Feature cards (4-col) |
| `grid grid-cols-1 md:grid-cols-2 gap-6` | Dashboard cards |
| `grid grid-cols-1 md:grid-cols-3 gap-4` | Quick actions |

### Responsive Breakpoints

- `sm:` (640px) — Padding adjustments, text sizing
- `md:` (768px) — Grid column changes (→ 2 col)
- `lg:` (1024px) — Grid column changes (→ 4 col)

---

## Icons

**Library:** Lucide React

### Sizing Convention

| Size | Classes | Usage |
|---|---|---|
| XS | `h-3 w-3` | Inline badge icons |
| SM | `h-3.5 w-3.5` | Copy buttons |
| Default | `h-4 w-4` or `size-4` | Standard UI icons |
| MD | `h-5 w-5` | Header logo icon |
| LG | `h-7 w-7` | Hero logo icon |
| XL | `h-16 w-16` | Error/empty state illustrations |

---

## Components (shadcn/ui)

All components live in `src/components/ui/`. Accept `className` for overrides via `cn()`.

Add new components with: `npx shadcn@latest add [component-name]`

### Button

6 variants: `default`, `secondary`, `outline`, `ghost`, `destructive`, `link`
4 sizes: `sm` (h-8), `default` (h-9), `lg` (h-10), `icon` (size-9)

### Card

Sub-components: `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`

Base: `rounded-lg border bg-card text-card-foreground shadow-sm`

### Input / Textarea

Height: `h-9` (input), `min-h-16` (textarea). Focus: ring with `ring-ring/50`.

### Badge

4 variants: `default`, `secondary`, `destructive`, `outline`
Base: `rounded-full border px-2.5 py-0.5 text-xs font-semibold`

### Dialog

Radix-based with overlay (`bg-black/50`), fade + zoom animations.

### DropdownMenu

Radix-based. Content: `rounded-md border p-1 shadow-md`.

---

## Focus & Interaction States

### Focus Ring (Global)

```
outline-2 outline-offset-2 outline-ring/70
```

### Disabled

```
disabled:pointer-events-none disabled:opacity-50
```

### Interactive Card Hover

```
transition-all duration-200 ease-out
hover:shadow-md hover:-translate-y-0.5
```

---

## Dark Mode

- **Method:** Class-based via `next-themes` with `attribute="class"` and `disableTransitionOnChange`
- **Default:** System preference
- **Toggle:** 3-way dropdown — Light / Dark / System
- All semantic color tokens swap automatically via `.dark` CSS selector

---

## Branding

### Logo Text

```tsx
<span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
  AppName
</span>
```

### Logo Icon Container

```tsx
<div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
  <Bot className="h-5 w-5 text-primary" />
</div>
```

Hero variant: `w-12 h-12 rounded-xl`
