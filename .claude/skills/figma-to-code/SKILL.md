---
name: figma-to-code
description: >
  Convert Figma designs to React components using the official Figma MCP plugin (globally authenticated).
  Use when given a Figma URL, node ID, or when the user says "implement this design", "build from figma",
  "match this screen", "convert figma to code", "what does this component look like in figma".
  Also supports the reverse: pushing code/components INTO Figma.
  Triggers on: "figma design", "from figma", "figma url", "convert this design", "implement the design",
  "based on the design", "build from design", "match this mockup", "match this wireframe",
  "push to figma", "create in figma", "generate figma design".
metadata:
  priority: 7
user-invocable: true
---

# Figma ↔ Code Workflow

The official Figma MCP plugin is globally authenticated — no `FIGMA_API_TOKEN` needed.

---

## Direction 1: Figma → Code

Convert a Figma design to a React component.

### Step 1: Parse the Figma URL

Extract `fileKey` and `nodeId` from the URL:
- `figma.com/design/:fileKey/:name?node-id=:nodeId` → convert `-` to `:` in nodeId

### Step 2: Fetch Design Context

Use `mcp__plugin_figma_figma__get_design_context` to get the full design data:
- Component structure and layout (auto-layout, flex direction, spacing)
- All text properties (font, size, weight, color)
- Fill colors, strokes, shadows, border radius
- Component names and variants

Then `mcp__plugin_figma_figma__get_screenshot` to see what it looks like visually.

### Step 3: Fetch Design Tokens

Use `mcp__plugin_figma_figma__get_variable_defs` to read design variables from the file.

Map Figma variables to project tokens (from DESIGN.md):

| Figma variable / value | Project token |
|---|---|
| Primary action color | `bg-primary text-primary-foreground` |
| Secondary/muted background | `bg-secondary` or `bg-muted` |
| Body text | `text-foreground` |
| Subdued text | `text-muted-foreground` |
| Card container | `bg-card text-card-foreground` |
| Error/danger | `text-destructive` |
| Success | `text-green-600 dark:text-green-400` |

Spacing: 4px=1, 8px=2, 12px=3, 16px=4, 24px=6, 32px=8, 48px=12, 64px=16
Border radius: 4-6px=rounded-sm, 6-8px=rounded-md, 10px=rounded-lg, 14px=rounded-xl

### Step 4: Check for Code Connect Mappings

Use `mcp__plugin_figma_figma__get_code_connect_suggestions` to check if any Figma component already has a code mapping. If yes — use the mapped code component directly.

Use `mcp__plugin_figma_figma__search_design_system` to find the Figma component in the design system and understand its usage.

### Step 5: Map to shadcn/ui

Before building custom, match Figma components to existing shadcn/ui equivalents:

| Figma pattern | shadcn/ui component |
|---|---|
| Container with header + content | `Card` + `CardHeader` + `CardContent` |
| Action button | `Button` (choose variant) |
| Text input / form field | `Input` |
| Multiline text field | `Textarea` |
| Status label / pill | `Badge` |
| Modal / overlay | `Dialog` |
| Dropdown / context menu | `DropdownMenu` |

### Step 6: Implement (in order)

1. **Layout**: Build outer flex/grid structure from auto-layout data
2. **Components**: Compose from shadcn/ui
3. **Tokens**: Apply Tailwind classes using semantic tokens (not raw values)
4. **Responsive**: Add sm:/md:/lg: breakpoints (mobile-first)
5. **States**: Implement all states shown in Figma:
   - Default, hover, focus, active, disabled
   - Loading, empty, error (add these even if not in Figma)

### Step 7: Verify

- [ ] Visual proportions match design intent
- [ ] Typography hierarchy correct (sizes, weights, colors)
- [ ] Color tokens used semantically
- [ ] Dark mode works
- [ ] Responsive across breakpoints
- [ ] All Figma component states implemented

---

## Direction 2: Code → Figma

Push a React component or page layout into a Figma file.

**Before calling `use_figma`, ALWAYS load the `/figma-use` skill first** — it contains critical instructions for the Plugin API.

For full page/screen layouts, also load `/figma-generate-design`.

### Quick reference

```
Load /figma-use skill → then call use_figma
Load /figma-generate-design skill → for full page layouts
Load /figma-code-connect → to map code components to Figma components
```

Use cases:
- Documenting a new component in the design system
- Creating a Figma mockup from existing React code
- Keeping Figma in sync with code changes

### Code Connect

Use `mcp__plugin_figma_figma__get_code_connect_suggestions` to find unmapped components and `mcp__plugin_figma_figma__get_context_for_code_connect` to generate `.figma.ts` mapping files.

Load the `/figma-code-connect` skill for the full Code Connect workflow.

---

## Key Principles

**Token-first, not pixel-perfect**: Map to design system tokens, not raw values.
- `text-muted-foreground` not `#6b7280`
- `bg-card` not `#ffffff`
- `shadow-md` not `box-shadow: 0 4px 6px rgba(0,0,0,0.1)`

**Semantic > exact**: Match design intent; use correct semantic meaning.
