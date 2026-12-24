# M1: Design System and Navigation

## Objective

Establish a consistent, accessible, responsive visual foundation for the web application before adding more learning experiences.

## Implemented

- Semantic design tokens for canvas, foreground, surfaces, borders, muted text, accent, status, shadows, typography, spacing, and radii.
- Shared UI primitives: `Eyebrow`, `SectionHeading`, `SurfaceCard`, and `ButtonLink`.
- Shared responsive site header with labelled primary navigation and mobile menu state.
- Theme provider supporting explicit light/dark selection, local persistence, and system preference as the initial default.
- Skip-to-content link and visible keyboard focus treatment.
- Reduced-motion support.
- Responsive homepage hero, learning-loop cards, curriculum list, and DSA course overview.
- Shared footer treatment.

## Design tokens

| Category | Tokens |
|---|---|
| Color | canvas, foreground, surface, surface-muted, border, muted, accent, accent-soft, success |
| Typography | system sans stack, monospace stack, editorial heading scale |
| Spacing | 4, 8, 12, 16, 24, 32, 48, 64, 96 px |
| Radius | 6, 10, 14, 20 px |
| Layout | 1120 px content width; responsive breakpoints at 720, 680, 420, and 390 px |

The token definitions live in `apps/web/app/globals.css`. The breakpoints are component-driven rather than a universal grid system.

## Theme behavior

1. Read the saved theme from local storage on mount.
2. If no valid saved value exists, use the operating system preference.
3. Toggle the root `dark` class and `data-theme` attribute.
4. Persist user selection when storage is available.
5. If storage is blocked, theme switching remains available for the current session.

The current implementation intentionally avoids a theme library. A small provider is sufficient for the current application.

## Accessibility baseline

- Primary navigation has an accessible name and stable `aria-controls` target.
- Mobile menu exposes `aria-expanded`.
- Icon-only controls have accessible labels.
- Decorative icons are hidden from assistive technology.
- Skip link provides keyboard access to the main content.
- Focus-visible styling is explicit.
- Reduced-motion preferences are respected.
- Content sections use headings and labelled regions where appropriate.

## Validation required

- Run lint, typecheck, unit tests, and production build.
- Verify keyboard-only navigation and menu operation.
- Verify theme persistence after reload and system preference when no preference is saved.
- Inspect at 320 px, 390 px, 768 px, 1024 px, and desktop widths.
- Run automated accessibility checks and browser tests when the browser test harness is added.

## Known limitations

- Theme is applied after client mount; a brief first-paint theme mismatch may occur on a cold load.
- The mobile navigation does not yet implement focus trapping. This is acceptable for a simple disclosure menu, provided focus order remains logical.
- No visual regression baseline exists yet. Reference screenshot comparison remains a separate validation task.
- Shared primitives are intentionally small. Do not turn them into a generic component framework without real use cases.
