# CRITICAL RULES - MUST FOLLOW

## RESPONSES

- Keep responses concise and to the point - unless the user asks otherwise

## PLANNING MODE

- Always ask clarifying questions
- Never assume design, tech stack or features
- Use deep-dive sub-agents to assist with research
- Use deep-dive sub-agents to review the different aspects of your plan before presenting to the user

## CHANGE / EDIT MODE

- Never implement features yourself when possible - use sub-agents!
- Identify changes from the plan that can be implemented in parallel, and use sub-agents to implement the features efficiently
- When using sub-agents to implement features, act as a coordinator only
- Use the best model for the task - premium models for complex tasks (like coding) and mid-tier models for simpler tasks, like documentation
- After completing features (large or small), always run commands like lint, type check and build to check code quality

## QUALITY CHECKS (run after every change)

- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript
- `npm run build` — Vite production build
- `npm run test:run` — Vitest (for logic/component changes)

## FIGMA DESIGN WORKFLOW

- When given a Figma URL, always use the /figma-to-code skill
- Map all Figma values to design system tokens before implementing
- Never hardcode colors, spacing, or typography — use tokens from DESIGN.md

## TESTING

- Use Vitest + React Testing Library for unit/integration tests
- Use Playwright for E2E browser tests
- Never assume your changes simply work, always test!
- If the project does not have any testing tools available, ask the user whether testing should be skipped

## UI DESIGN

- Always follow the UI design system when creating or reviewing components or pages
- Design System: @DESIGN.md
