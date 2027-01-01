# Development Standards

This document defines the universal development standards for EmberDocs.

## Core principles

- Clarity over cleverness
- DRY (do not repeat yourself)
- Small, composable modules
- Fail fast with explicit errors
- Documentation is part of the product

## Code style

- **TypeScript**: strict mode required. Avoid `any`; use `unknown` and narrow.
- **Formatting**: Prettier is the source of truth.
- **Linting**: ESLint must pass with no errors.
- **Naming**:
  - React components: PascalCase (for example, `SearchPalette.tsx`)
  - Utilities: kebab-case file names (for example, `build-search-index.ts`)
  - Functions and variables: camelCase
  - Constants: SCREAMING_SNAKE_CASE
- **Design**:
  - Keep functions focused and single-purpose.
  - Prefer shared utilities over duplicated logic.
  - Avoid hidden side effects in helpers.

## Testing and quality

- Use the testing pyramid:
  - Unit tests for core logic
  - Integration tests for module boundaries
  - End-to-end tests for critical user flows (when applicable)
- Keep tests deterministic. Avoid timing-based flakiness.
- Target at least 70% coverage overall, and higher for critical-path modules.

## Documentation requirements

When making meaningful changes:

- Update `CHANGELOG.md` under `[Unreleased]`.
- Create a progress log in `framework-docs/progress/YYYY_MM_DD.md`.
- If you make a major architecture decision, update `framework-docs/guides/ARCHITECTURE-DECISIONS.md`.

Useful references:

- `dev-docs/Quick-Reference.md`
- `framework-docs/guides/DEV-SETUP-VERIFICATION.md`
- `framework-docs/guides/ARCHITECTURE-DECISIONS.md`

## Security and configuration

- Never commit secrets (`.env.local`, `.env.production`, API keys, tokens).
- Validate all user-controlled input.
- Avoid unsafe HTML rendering patterns.

## Accessibility

- Target WCAG 2.1 Level AA.
- Ensure keyboard navigation works end-to-end.
- Use semantic HTML and ARIA labels where needed.

## Licensing and third-party dependencies

- Core license: `LICENSE`
- Third-party notices: `NOTICES.md`

When adding dependencies:

- Verify the dependency license is allowed by `npm run license-check`.
- Update `NOTICES.md` when adding dependencies.

## Local verification

Before opening a PR, run:

```bash
npm run check
```


