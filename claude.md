# Contributor Guidelines — EmberDocs

**IMPORTANT:** This file, `.cursorrules`, and `AGENTS.md` must stay in sync. See "Sync Instructions" at bottom.

**For universal development standards applicable to any project, see:** `DEVELOPMENT-STANDARDS.md`

---

## Universal Standards (Apply to All Projects)

See `DEVELOPMENT-STANDARDS.md` for comprehensive details on:
- **Philosophy & Principles:** Clarity over cleverness, DRY, YAGNI, fail fast, documentation as code
- **Code Organization:** Directory structure, module organization, functional cohesion
- **Coding Style:** TypeScript strict mode, naming conventions (PascalCase/camelCase/kebab-case), formatting (Prettier, ESLint)
- **Testing & Quality:** Unit/integration/E2E pyramid, Jest setup, coverage targets (60–80%)
- **Documentation:** README, technical specs, API docs, progress logs, architecture decisions
- **Git & Version Control:** Conventional Commits, branch strategy, semantic versioning
- **Pull Requests:** Requirements, code review checklist, scope management
- **Configuration & Secrets:** Environment variables, .env.example, never commit secrets
- **CI/CD & Build Pipeline:** Standard build steps, GitHub Actions, deployment strategy
- **Performance:** Lighthouse targets (≥85), bundle size limits, API response times
- **Accessibility:** WCAG 2.1 Level AA minimum (4.5:1 color contrast, keyboard navigation, ARIA labels)
- **Security:** Input validation, SQL injection prevention, XSS prevention, secrets management
- **Architecture Decisions:** ADL pattern, documenting decisions with context/alternatives/consequences

---

## Project-Specific Guidelines (EmberDocs)

### Project Overview

EmberDocs is a documentation platform built with Next.js 16, TypeScript, and Tailwind CSS. It features:
- **Fast Content Pipeline:** Markdown/MDX parsing with YAML frontmatter
- **Auto-Generated Navigation:** Sidebar built from file structure
- **Client-Side Search:** FlexSearch pre-built at build time, <100ms queries
- **Dark-First Theme:** CSS variables with light theme opt-in
- **Plugin System:** 4 lifecycle hooks for extensibility (Phase 02)
- **Multi-Version Support:** Git-tag based versioning with fallback

### Code Organization

```
src/
├── app/              # Next.js App Router (routes, layouts, pages)
├── lib/              # Business logic, utilities, parsing
├── components/       # React components (common, layout, features)
└── styles/           # Global CSS, design tokens, Tailwind config

docs/                 # Developer documentation (docs/planning, docs/progress)
user-docs/            # User guides (setup, deployment, troubleshooting)
brand/                # Design assets, logos, style guide
```

**Key files:**
- `src/lib/content.ts` — Content pipeline (D1.1 critical path)
- `src/lib/navigation.ts` — Navigation generator
- `src/lib/search.ts` — Search indexing
- `src/app/docs/[...slug]/page.tsx` — Doc page renderer
- `docs/ARCHITECTURE-DECISIONS.md` — Locked decisions (ADL-001 through ADL-012)
- `docs/QUICK-REFERENCE.md` — Developer cheat sheet

### Development Workflow

**Before starting work:**
1. Read `docs/QUICK-REFERENCE.md` (5 min overview)
2. Understand Phase 01 deliverables in `docs/planning/mvp_phase01of02.md`
3. Check `docs/ARCHITECTURE-DECISIONS.md` for locked decisions

**While coding:**
```bash
npm run dev              # Next.js server at http://localhost:3000
npm test -- --watch     # Jest in watch mode
npm run lint            # ESLint + Prettier check
npm run format          # Auto-format code
npm run typecheck       # TypeScript strict mode
```

**Before submitting PR:**
```bash
npm run check           # Full CI suite (lint → typecheck → test → build)
```

### Naming Conventions

| Type | Case | Example |
|------|------|---------|
| React Components | PascalCase | `SearchPalette.tsx`, `DocPage.tsx` |
| Utilities/Functions | camelCase | `parseMarkdown()`, `generateNav()` |
| Files (utilities) | kebab-case | `parse-markdown.ts`, `generate-nav.ts` |
| Test Files | *.test.ts | `parse-markdown.test.ts` |
| Directories | kebab-case | `src/lib/utils/`, `src/components/layout/` |
| Markdown Docs | Title Case | `QUICK-REFERENCE.md`, `DEVELOPMENT-STANDARDS.md` |
| Constants | SCREAMING_SNAKE_CASE | `MAX_SEARCH_RESULTS = 100` |
| Config Objects | camelCase | `searchConfig = { ... }` |

### TypeScript Standards

**Always use:**
- Explicit function return types: `function parseMarkdown(input: string): ParseResult { ... }`
- Typed props: `interface ComponentProps { title: string; onClick: () => void; }`
- `as const` for literal types: `const routes = ['/docs', '/api'] as const`
- Avoid `any` type; use `unknown` if truly unknown, then type narrow

**Example:**
```typescript
// ✅ Good: Clear types, explicit return
export interface ContentData {
  frontmatter: Record<string, any>;
  body: string;
  toc: TocEntry[];
}

export function parseMarkdown(input: string): ContentData {
  const [fm, body] = input.split('---\n');
  return { frontmatter: parseFrontmatter(fm), body, toc: generateToc(body) };
}

// ❌ Bad: Implicit types, unclear
export function parse(x: any): any {
  return x.split('---\n');
}
```

### Documentation Requirements (Every PR)

Each PR must include:

1. **Progress Log** — Create `docs/progress/YYYY_MM_DD.md`
   ```markdown
   # Progress: 2025-12-24
   ## Summary
   - ✅ Implemented D1.1 (content pipeline)
   - ✅ Added 10 unit tests

   ## Work Done
   - Markdown parsing with frontmatter extraction
   - Table of contents generation
   - Error handling for malformed YAML

   ## Blockers
   - None

   ## Next Steps
   - Implement D1.2 (navigation generator)
   ```

2. **Changelog Update** — Add to `CHANGELOG.md` under `[Unreleased]`
   ```markdown
   ### Added
   - Content pipeline module with Markdown/MDX parsing (#PR)
   - YAML frontmatter extraction and validation
   - Automatic TOC generation from headings
   ```

3. **Architecture Decision** — If major decision made, create ADL entry in `docs/ARCHITECTURE-DECISIONS.md`
   ```markdown
   ## ADL-XXX: [Decision Title]
   **Date:** YYYY-MM-DD
   **Status:** Accepted
   **Context:** [Why this decision matters]
   **Decision:** [What we decided]
   **Alternatives:** [What else we considered]
   **Consequences:** [Pros/cons]
   ```

4. **User Docs** — If UI/behavior changed, update `user-docs/`
5. **Developer Docs** — If architecture changed, update `docs/`

### Testing Standards

**Unit Test Example:**
```typescript
describe('parseMarkdown', () => {
  it('should extract frontmatter and body', () => {
    const input = '---\ntitle: Test\n---\n# Hello';
    const result = parseMarkdown(input);

    expect(result.frontmatter.title).toBe('Test');
    expect(result.body).toContain('# Hello');
  });

  it('should handle missing frontmatter', () => {
    const input = '# Hello';
    const result = parseMarkdown(input);

    expect(result.frontmatter).toEqual({});
    expect(result.body).toBe('# Hello');
  });
});
```

**Coverage targets:**
- D1.1 (content parsing): ≥80% (critical path)
- D1.2–D1.4 (navigation, search, components): ≥70%
- Overall: ≥70% for Phase 01

### Git Workflow

**Branch naming:**
```bash
git checkout -b feature/search-indexing      # New feature
git checkout -b fix/parser-crash-on-empty    # Bug fix
git checkout -b chore/update-eslint-config   # Chore/docs
```

**Commit messages (Conventional Commits):**
```bash
git commit -m "feat(parser): add YAML frontmatter extraction"
git commit -m "fix(nav): handle missing sidebar items gracefully"
git commit -m "docs: add development standards guide"
git commit -m "test(search): increase FlexSearch coverage to 85%"
```

**Before pushing:**
```bash
git log --oneline -5              # Review recent commits
git status                        # Check for uncommitted changes
npm run check                     # Run full CI locally
```

### Configuration & Secrets

**Environment variables:**
- `.env.example` — Public + placeholder vars (checked in)
- `.env.local` — Real secrets (add to .gitignore, NOT checked in)

**Setup:**
```bash
cp .env.example .env.local
# Edit .env.local with real values
```

**Never commit:** `.env.local`, `.env.production`, API keys, database passwords, tokens

### License Compliance & Third-Party Notices

**Current Status:**
- ✅ Core framework is licensed under the EmberDocs Core Proprietary License (source-available). See `LICENSE`.
- ✅ Plugin SDK (`sdk/`) is licensed under GPLv3. See `sdk/LICENSE`.
- ✅ NOTICES.md file documents third-party licenses
- ✅ Automated license checking via `npm run license-check`
- ✅ License check integrated into `npm run check` command

**When adding dependencies:**
- Check license compatibility before installing
- Update NOTICES.md with new dependencies
- Run `npm run license-check` to verify no conflicts
- Prefer permissive licenses (MIT, Apache-2.0, BSD) and avoid strong copyleft (GPL, AGPL) in the core framework

**License checking:**
- `npm run license-check` - Verify all dependency licenses
- Integrated into CI/CD pipeline via `npm run check`
- Fails build if incompatible licenses detected

### Locked Decisions (ADL)

These decisions are fixed for Phase 01–02. Follow them:

- **ADL-008:** Plugin system uses 4 lifecycle hooks (onBuild, onParseMD, onSearchIndex, onRender)
- **ADL-009:** Search performance target <100ms per query on 1000 docs (Week 1 spike to validate)
- **ADL-010:** Git-tag versioning with fallback to single version
- **ADL-011:** Hybrid testing (TDD for D1.1; implement-then-test for D1.2–D1.4)
- **ADL-012:** WCAG 2.1 Level AA accessibility (US ADA + EU compliance)

See `docs/ARCHITECTURE-DECISIONS.md` for full context.

### Design & Branding

- **Style Guide:** `brand/EMBERDOCS-STYLE-GUIDE.md`
- **Logo Variants:** `brand/logos/` (add new exports, never overwrite)
- **Mockups:** `brand/mockups/` (reference, not source of truth)
- **Assets:** Always check style guide before adding new components

---

## Sync Instructions

**These three files must always stay in sync:**
1. **.cursorrules** — Concise rules for AI assistants
2. **claude.md** (this file) — Detailed guidelines for humans
3. **AGENTS.md** — Contributing process and standards

**When you make changes:**
- Update all three files with consistent content
- Keep "Universal Standards" sections identical across all three files
- Project-specific sections can be formatted differently (detailed in claude.md, concise in .cursorrules)
- Include sync instructions in each file

**Changes requiring sync:**
- New coding style rule → add to all three + DEVELOPMENT-STANDARDS.md
- New tool/dependency → add to all three
- New documentation requirement → add to all three
- Architecture decision locked → create ADL entry + update all three + DEVELOPMENT-STANDARDS.md
- Phase plan updated → reflect in all three
