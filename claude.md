# Contributor Guidelines — EmberDocs

**IMPORTANT:** This file, `.cursorrules`, and `AGENTS.md` must stay in sync. See "Sync Instructions" at bottom.

**For universal development standards applicable to any project, see:** `framework-docs/guides/DEVELOPMENT-STANDARDS.md`

---

## Universal Standards (Apply to All Projects)

See `framework-docs/guides/DEVELOPMENT-STANDARDS.md` for comprehensive details on:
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
- **Fast Content Pipeline:** Markdown parsing with YAML frontmatter
- **Auto-Generated Navigation:** Sidebar built from file structure
- **Client-Side Search:** FlexSearch pre-built at build time, <100ms queries
- **Dark-First Theme:** CSS variables with light theme opt-in
- **Multi-Version Support:** Git-tag based versioning with fallback

### Code Organization

```
src/
├── app/              # Next.js App Router (routes, layouts, pages)
├── lib/              # Business logic, utilities, parsing
├── components/       # React components (common, layout, features)
└── styles/           # Global CSS, design tokens, Tailwind config

packages/cli/         # Command line tool (`emberdocs check`), published separately from the site
docs/                 # Example documentation (docs/examples/ only)
dev-docs/            # User-facing documentation (Setup.md, Deployment.md, Quick-Reference.md)
framework-docs/      # Framework development documentation (specs/, guides/, planning/, progress/)
brand/                # Design assets, logos, style guide
```

**Key files:**
- `src/lib/content.ts` — Content pipeline (D1.1 critical path)
- `src/lib/navigation.ts` — Navigation generator
- `src/lib/search.ts` — Search indexing
- `src/app/docs/[...slug]/page.tsx` — Doc page renderer
- `framework-docs/guides/ARCHITECTURE-DECISIONS.md` — Locked decisions (ADL-001 through ADL-012)
- `dev-docs/Quick-Reference.md` — User quick reference

### Development Workflow

**Before starting work:**
1. Read `dev-docs/Quick-Reference.md` (5 min overview) - User quick reference
2. Read `framework-docs/README.md` - Framework development docs overview
3. Understand Phase 01 deliverables in `framework-docs/planning/mvp_phase01of02.md`
4. Check `framework-docs/guides/ARCHITECTURE-DECISIONS.md` for locked decisions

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

1. **Progress Log** — Create `framework-docs/progress/YYYY_MM_DD.md`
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
   - Content pipeline module with Markdown parsing (#PR)
   - YAML frontmatter extraction and validation
   - Automatic TOC generation from headings
   ```

3. **Architecture Decision** — If major decision made, create ADL entry in `framework-docs/guides/ARCHITECTURE-DECISIONS.md`
   ```markdown
   ## ADL-XXX: [Decision Title]
   **Date:** YYYY-MM-DD
   **Status:** Accepted
   **Context:** [Why this decision matters]
   **Decision:** [What we decided]
   **Alternatives:** [What else we considered]
   **Consequences:** [Pros/cons]
   ```

4. **User Docs** — If UI/behavior changed, update `dev-docs/`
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
- ✅ Core framework is open source under the MIT License. See `LICENSE`.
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

- **ADL-009:** Search performance target <100ms per query on 1000 docs (Week 1 spike to validate)
- **ADL-010:** Git-tag versioning with fallback to single version
- **ADL-011:** Hybrid testing (TDD for D1.1; implement-then-test for D1.2–D1.4)
- **ADL-012:** WCAG 2.1 Level AA accessibility (US ADA + EU compliance)

See `framework-docs/guides/ARCHITECTURE-DECISIONS.md` for full context.

### Design & Branding

- **Style Guide:** `brand/EMBERDOCS-STYLE-GUIDE.md`
- **Logo Variants:** `brand/logos/` (add new exports, never overwrite)
- **Mockups:** `brand/mockups/` (reference, not source of truth)
- **Assets:** Always check style guide before adding new components

---

## Documentation Maintenance

**IMPORTANT:** Keep all documentation up to date and well-organized. Documentation is a first-class citizen in this project.

### Documentation Organization Standards

**Naming Conventions:**
- **Developer docs** (`dev-docs/`): ALL CAPS with hyphens for technical docs (e.g., `ARCHITECTURE-DECISIONS.md`, `EMBERDOCS-TECHNICAL-SPEC.md`), Title Case for user guides (e.g., `Setup.md`, `Quick-Reference.md`)
- **Example docs** (`docs/examples/`): kebab-case (e.g., `getting-started.md`, `api-reference.md`)

**Directory Structure:**
- `framework-docs/specs/` - Technical specifications (EMBERDOCS-TECHNICAL-SPEC.md, etc.)
- `framework-docs/guides/` - Development guides (ARCHITECTURE-DECISIONS.md, DEVELOPMENT-STANDARDS.md, etc.)
- `framework-docs/planning/` - Phase plans and planning documents
- `framework-docs/progress/` - Daily progress logs (YYYY_MM_DD.md format)
- `dev-docs/` (root) - User guides and project overview docs (Setup.md, Deployment.md, Quick-Reference.md, PROJECT-OVERVIEW.md, etc.)
- `docs/examples/` - Example documentation files (user-facing sample docs)

**Reference Documentation:**
- `DOCUMENTATION.md` at repository root provides complete documentation index
- Always update `DOCUMENTATION.md` when adding, moving, or renaming documentation files

### When to Update Documentation

**Always update when:**
- Adding new features or changing existing functionality
- Making architectural decisions (create ADL entry in `framework-docs/guides/ARCHITECTURE-DECISIONS.md`)
- Changing setup or deployment processes
- Updating dependencies or tools
- Completing deliverables (update progress logs)
- Fixing bugs that affect user workflows

**Update specific docs:**
- **Technical Specs** (`framework-docs/specs/`): When architecture, API, or system design changes
- **Architecture Decisions** (`framework-docs/guides/ARCHITECTURE-DECISIONS.md`): When making major technical decisions
- **Progress Logs** (`framework-docs/progress/`): Daily (end of work day) - use format `YYYY_MM_DD.md`
- **User Docs** (`dev-docs/`): When features change or new setup steps added
- **README.md**: When project overview, quick start, or key features change
- **DOCUMENTATION.md**: When documentation structure changes (new files, moved files, renamed files)

### Documentation Quality Checklist

Before committing documentation changes:
- [ ] All file paths and references are accurate (use relative paths)
- [ ] Cross-references between documents are updated
- [ ] Naming conventions are followed (ALL CAPS for dev docs, Title Case for user docs)
- [ ] `DOCUMENTATION.md` is updated if structure changed
- [ ] Progress log created if this is a work session
- [ ] No broken links (verify with `grep` or link checker)
- [ ] Code examples are tested and accurate
- [ ] Screenshots/mockups are up to date (if applicable)

### Cross-Reference Maintenance

**Always maintain accurate cross-references:**
- Use relative paths: `framework-docs/specs/EMBERDOCS-TECHNICAL-SPEC.md` (not absolute paths)
- When moving files, update ALL references across the codebase
- Use `grep` to find all references before moving/renaming files:
  ```bash
  grep -r "old-filename" . --include="*.md"
  ```
- Update references in: README.md, DOCUMENTATION.md, planning docs, progress logs, and internal cross-references

### Documentation Review Process

**During code review, verify:**
- [ ] Documentation changes match code changes
- [ ] New features are documented
- [ ] Breaking changes are clearly marked
- [ ] Examples and code snippets are accurate
- [ ] Links and references work
- [ ] Progress log is created/updated

**Before merging:**
- [ ] All documentation references are valid
- [ ] `DOCUMENTATION.md` reflects current structure
- [ ] No orphaned documentation files
- [ ] Documentation follows naming conventions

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
- New coding style rule → add to all three + framework-docs/guides/DEVELOPMENT-STANDARDS.md
- New tool/dependency → add to all three
- New documentation requirement → add to all three
- Architecture decision locked → create ADL entry + update all three + framework-docs/guides/DEVELOPMENT-STANDARDS.md
- Phase plan updated → reflect in all three
- Documentation structure/organization changed → update all three + DOCUMENTATION.md
