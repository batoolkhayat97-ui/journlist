# Journalist AI

- Follow clean code, DRY, KISS, and separation of concerns. Use clear, descriptive names and avoid oversized components and excessive abstractions.
- Use focused, readable functional React components and hooks. Reuse existing components before adding new ones, and extract reusable components to avoid duplicated markup.
- Use Tailwind CSS as the primary styling solution and centralize shared design tokens in `src/styles/`.
- Use Redux Toolkit only for shared application state. Keep temporary form and UI state local.
- Use React Hook Form and Zod for complex forms.
- Separate UI, state management, mock data, and API services. Keep mock functionality separate from real backend integration.
- Preserve supplied screenshots and HTML/CSS references. Convert reference HTML into proper JSX and migrate styles to Tailwind utilities.
- Build responsive, accessible interfaces one page at a time. Avoid unnecessary edits to completed pages and unrelated files.
- Install dependencies only when there is a clear need. Never expose credentials or store passwords in Redux.
- Run relevant lint and build checks after changes. Keep responses concise and avoid printing full source code.

- Put shared workspace chrome in `src/components/layout/`. Nest workspace routes under `AppLayout` and render them through React Router's `Outlet`. Keep public routes outside this layout.
- Keep shared UI primitives in `src/components/ui/` and sidebar items in `src/components/layout/navigation.js`. Derive active styles from `NavLink` and keep unavailable destinations disabled.
- Use Vitest for focused schema and reducer tests. Run `npm run lint`, `npm test`, and `npm run build` for changes that affect application behavior.

## Functional scope

- Implement only requested features and supplied design requirements.
- Never invent additional functionality.
- Maintain traceability to functional requirement IDs.
- Clearly distinguish mock functionality from real backend functionality.

## Internationalization

- Support English and Arabic.
- English is the default language.
- Prepare components for future i18next integration.
- Prefer logical Tailwind utilities for RTL/LTR compatibility.
- Keep UI text and validation messages easy to localize.
- Complete translations after implementing all core pages.
