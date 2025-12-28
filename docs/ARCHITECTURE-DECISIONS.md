# Architecture Decision Log (ADL)

## Overview

This document records major architecture decisions made during EmberDocs development. Use this as a reference for understanding the "why" behind technical choices and as a guide for future decisions.

**Format:** Date | Title | Status | Context | Decision | Alternatives Considered | Consequences

---

## ADL-001: Next.js App Router with TypeScript Strict Mode

**Date:** 2025-12-20
**Status:** Accepted
**Context:**
- EmberDocs targets modern, developer-friendly documentation with fast static generation and instant search
- Project emphasizes TypeScript safety and reduced runtime errors
- Need for flexible routing, server/client component separation, and future streaming/concurrent features

**Decision:**
Use Next.js 16 App Router (not Pages Router) with TypeScript 5 in strict mode (`strict: true` in tsconfig.json). Path aliases configured as `@/*` → `src/*`.

**Alternatives Considered:**
- Pages Router: Legacy, less flexible for future streaming and async components
- Remix: Good for dynamic routes, but overkill for a doc framework where most content is static/versioned
- Astro: Excellent for static sites, but less suited for dynamic search, real-time indexing, and interactive plugins

**Consequences:**
- ✅ Future-proof, enables streaming and concurrent features
- ✅ Cleaner codebase with server/client boundaries explicit
- ✅ Better TypeScript support; fewer `any` types needed
- ⚠️ Steeper learning curve for contributors unfamiliar with modern React patterns
- ⚠️ Requires discipline to prevent over-component-ization

**Related Docs:** `emberdocs-technical-spec.md`, `tsconfig.json`

---

## ADL-002: Tailwind CSS for Styling + Dark Theme First

**Date:** 2025-12-20
**Status:** Accepted
**Context:**
- EmberDocs is documentation software used by developers, often in dark/terminal environments
- Need for rapid iteration on UI themes without custom CSS maintenance burden
- Brand identity emphasizes clean, accessible, modern design

**Decision:**
Use Tailwind CSS for utility-first styling. Default to dark theme; light theme as opt-in via CSS variables and `data-theme` attribute. Primary accent color: `#7f5af0` (purple).

**Alternatives Considered:**
- styled-components: Powerful but adds runtime overhead and bundle size
- CSS Modules: Scoped CSS, but manual class composition is verbose
- Panda CSS: Newer, zero-runtime, but ecosystem still maturing

**Consequences:**
- ✅ Fast development and design iteration
- ✅ Smaller bundle size than CSS-in-JS
- ✅ Dark theme built-in from the start (better for developers)
- ⚠️ Tailwind classes can become long; requires disciplined component extraction
- ⚠️ Learning curve for team unfamiliar with utility-first CSS

**Related Docs:** `src/app/globals.css`, `.cursorrules` (styling principles), `brand/EMBERDOCS-STYLE-GUIDE.md`

---

## ADL-003: FlexSearch for Client-Side Full-Text Search (Not ElasticSearch/Algolia)

**Date:** 2025-12-20
**Status:** Accepted
**Context:**
- EmberDocs emphasizes privacy-first architecture: no external SaaS dependencies for core functionality
- Documentation content is static/versioned and regenerated on deploy; search index can be pre-built
- Goal: sub-50ms search results for small-to-medium doc sites (up to 1M+ pages possible with optimization)

**Decision:**
Implement search using FlexSearch (JavaScript library). Pre-generate search index at build time, ship as JSON in static assets, and load client-side. No server-side search backend needed.

**Alternatives Considered:**
- Algolia: Fast, reliable, but vendor lock-in and per-query cost
- ElasticSearch: Powerful, but operational overhead and infrastructure cost
- Meilisearch: Self-hosted, good performance, but adds deployment complexity
- Server-side database search (PostgreSQL full-text): Simpler ops, but slower than pre-built index on client

**Consequences:**
- ✅ Zero operational overhead; ships as static asset
- ✅ Full privacy: no docs sent to external servers
- ✅ Scales well for typical doc site sizes (up to 1M+ pages with optimization)
- ✅ No network latency for search UI (instant, offline-capable)
- ⚠️ Search index size grows with docs; must monitor bundle bloat
- ⚠️ Updating search index requires full rebuild/deploy (not real-time)
- ⚠️ Client-side search less suitable for massive doc repositories

**Related Docs:** `emberdocs-technical-spec.md#search-indexing`, `mvp_phase01of02.md`

---

## ADL-004: PostgreSQL + Prisma ORM for Optional Persistence (Not Firebase/MongoDB)

**Date:** 2025-12-20
**Status:** Accepted
**Context:**
- EmberDocs can operate as static-only (no database required) but optionally supports persistence for features like comments, usage analytics, API tokens
- Need for relational schema: users, orgs, projects, versions, comments; multi-tenancy support
- Self-hosted deployment is a core value; avoid vendor lock-in

**Decision:**
Use PostgreSQL as the primary database (optional; can run without it). Prisma ORM handles migrations, schema management, and type-safe queries. Schema includes multi-tenancy fields and privacy-first analytics.

**Alternatives Considered:**
- Firebase: Fast to prototype, but vendor lock-in and less flexibility for self-hosted
- MongoDB: NoSQL flexibility, but schema complexity for features like versioning and multi-tenancy
- SQLite: Works for single-user, but doesn't scale to multi-tenant/multi-org without complexity

**Consequences:**
- ✅ Self-hosted compatible; no vendor lock-in
- ✅ Relational schema cleaner for user/org/project hierarchy
- ✅ Prisma provides type-safe queries and migrations
- ⚠️ Deployment requires database setup (adds complexity for "free tier" users)
- ⚠️ Type sync between Prisma and business logic requires discipline

**Related Docs:** `emberdocs-database-schema.md`, `emberdocs-technical-spec.md#database`

---

## ADL-005: Git-Native Versioning (Not Version Management UI)

**Date:** 2025-12-20
**Status:** Accepted
**Context:**
- EmberDocs is for developer audiences who already use Git
- Versions correspond to Git tags/branches in the source repo (e.g., docs in `main`, older in `v1.0` tag)
- Avoids complexity of separate version management UI; leverages existing Git workflows

**Decision:**
Versions are defined by Git tags (e.g., `v1.0`, `v2.0`) or branch names in the docs source. Build time detects current Git ref and renders docs accordingly. No version management UI needed; users manage versions like code.

**Alternatives Considered:**
- Version switcher UI: Custom dropdown to select version; requires separate storage/UI
- Semantic versioning in URL structure: Implicit in Git refs, simpler for developers
- API-driven version management: Overcomplicated for typical doc use case

**Consequences:**
- ✅ Leverages familiar Git workflows; no new UI to learn
- ✅ Versions are code-like; tracked in version control
- ✅ Easy to support multiple versions in parallel (different branches)
- ⚠️ Requires Git repo for docs; not suitable for non-code content
- ⚠️ End users (non-developers) may find version switching less intuitive

**Related Docs:** `emberdocs-technical-spec.md#versioning`, `embp_phase01of02.md`

---

## ADL-006: AGPL-3.0 Core + GPLv3 Plugin SDK for Licensing

**Date:** 2025-12-20  
**Updated:** 2025-12-28 (superseded)  
**Status:** Superseded by ADL-013  
**Context:**
- EmberDocs aims to be free-to-self-host (core framework) with strong copyleft protection
- Plugins (themes, integrations) should be community-extensible; encourage open-source contributions
- Need to ensure network service providers share source code modifications

**Decision:**
- **Core framework:** AGPL-3.0 license, open source with strong copyleft (ensures network service providers share source code)
- **Plugin SDK:** GPLv3 license; plugins must be open-source, but can integrate with proprietary code
- **Licensed integrations:** Separate paid tier for official plugins/themes (future)

**Alternatives Considered:**
- Fully open-source (MIT): Strong community, but harder to monetize; no revenue for maintenance
- Fully proprietary: Limits adoption and community plugins; not developer-friendly
- Dual licensing (AGPL + commercial): Stronger copyleft, but can discourage enterprise adoption

**Consequences:**
- ✅ Free core appeals to developers and small teams
- ✅ GPL plugins encourage community contributions while protecting against forks
- ✅ Clear path to monetization via paid plugins/themes
- ⚠️ GPL licensing may deter some commercial users (need clear legal guidance)
- ⚠️ Requires discipline to categorize code as core vs. plugin

**Related Docs:** `EMBERDOCS-LICENSING.md`, `LICENSING-UPDATE-SUMMARY.md`

---

## ADL-007: Phase-Based MVP Development (6-Week Plan)

**Date:** 2025-12-23
**Status:** Accepted
**Context:**
- Project scope is large (versioning, search, theming, plugins, analytics)
- Team is small; need to prioritize ruthlessly
- Early feedback from docs authors and users is critical

**Decision:**
Split MVP into 2 phases over 6 weeks:
- **Phase 01 (Weeks 1-3):** Core engine (content loading, TOC/nav generation, syntax highlighting, dark/light themes, instant search)
- **Phase 02 (Weeks 4-6):** Stabilization & plugins (accessibility, perf budgets, plugin hooks, CI integration, expanded docs)

Full feature set (versioning, team accounts, analytics) deferred to Beta/v1.0.

**Alternatives Considered:**
- Waterfall (6 months of planning, then build): Slow feedback loop; misses real user needs
- Continuous delivery (no phases): Risk of incomplete MVP; hard to coordinate
- Single 2-week sprint: Too short for meaningful features

**Consequences:**
- ✅ Clear, achievable milestones every 1-3 weeks
- ✅ Early user feedback in Phase 01 informs Phase 02 priorities
- ✅ Reduces pressure to over-engineer; focus on essentials
- ⚠️ Risk of scope creep if phases not strictly enforced
- ⚠️ Deferred features (versioning, analytics) may feel incomplete

**Related Docs:** `mvp_phase01of02.md`, `mvp_phase02of02.md`, `emberdocs-roadmap.md`

---

## ADL-008: Plugin System — Minimal Hooks for MVP (4 Hooks)

**Date:** 2025-12-23
**Status:** Accepted
**Context:**
- EmberDocs needs extensibility for themes, custom transformers, and integrations
- Risk: Too many hooks = scope creep; too few = plugins can't do useful things
- MVP Phase 02 (Week 2) allocates limited time for plugin system design

**Decision:**
Implement 4 lifecycle hooks for MVP: `onBuild`, `onParseMD`, `onSearchIndex`, `onRender`.
- `onBuild`: Runs at start of build; can generate assets or config
- `onParseMD`: Transforms parsed Markdown AST (e.g., inject metadata, custom syntax)
- `onSearchIndex`: Enriches search index (e.g., boost certain docs, add custom fields)
- `onRender`: Post-processes rendered HTML (e.g., theme variants, inject analytics)

**Design for Extensibility:** Use a hook registry pattern so v1.0 can add more hooks without breaking existing plugins. Example: `plugin.hooks.register('onBuild', callback)` instead of `plugin.onBuild = callback`.

**Alternatives Considered:**
- Minimal (2 hooks): Too restrictive; couldn't support common use cases
- Rich (8+ hooks): Scope creep; delays Phase 02; overkill for MVP
- None (no plugins yet): Misses extensibility opportunity; harder to retrofit later

**Consequences:**
- ✅ Covers 80% of plugin use cases (themes, metadata, search, rendering)
- ✅ Scoped and shippable in Phase 02
- ⚠️ Defers CLI commands, real-time webhooks, component system to v1.0
- ⚠️ Requires sample plugins to validate design adequacy

**Deferred to v1.0:** CLI hooks, theme system, component registration, real-time indexing.

**Related Docs:** `docs/planning/mvp_phase02of02.md` (D2.4), `docs/FEATURE-DEPENDENCIES.md`

---

## ADL-009: Search Performance Target — <100ms for 1000 Docs

**Date:** 2025-12-23
**Status:** Accepted
**Context:**
- FlexSearch is proven fast for small–medium docs (100–500 docs = <50ms)
- At 1000 docs, index JSON may grow to 500KB+, affecting load time
- Aggressive <50ms target risks discovering too late (Phase 01 Week 3) that it's unachievable

**Decision:**
Set target at **<100ms per query on 1000 docs** with index JSON <500KB.
- Week 1 Phase 01: Spike on FlexSearch with realistic doc volume to validate
- If we exceed <100ms: escalate to Phase 02 optimization (code splitting, lazy loading)
- If we beat <100ms: bonus; consider it a win

**Why <100ms Over <50ms:**
- <100ms still feels instant to users (human perception threshold ~200ms)
- More forgiving for developers; reduces optimization pressure
- Can always optimize further in Phase 02 if needed

**Spike Plan (Week 1):**
1. Parse 1000 realistic docs (Markdown + frontmatter)
2. Build FlexSearch index; measure size (target <500KB)
3. Load index in browser; measure load time
4. Run 10 typical queries; measure average query time
5. Report: Is <100ms achievable or need optimization?

**Alternatives Considered:**
- <50ms target (aggressive): High risk; may force band-aids in Phase 01
- <200ms target (loose): Too lenient; poor user experience
- <100ms with tiered targets: Add complexity (docs say "large sites slower"); confusing

**Consequences:**
- ✅ Realistic, achievable target; reduces Phase 01 risk
- ✅ Early spike (Week 1) validates before full Phase 01 commitment
- ✅ Can still optimize further if needed
- ⚠️ Some users may see 80–100ms on very large doc sites (acceptable trade-off)

**Related Docs:** `docs/planning/mvp_phase01of02.md` (D1.3), `docs/FEATURE-DEPENDENCIES.md`

---

## ADL-010: Git-Tag Versioning — Fallback to Single Version if Git Unavailable

**Date:** 2025-12-23
**Status:** Accepted
**Context:**
- Git-native versioning leverages familiar workflows for developers
- Git history may be unavailable in CI/CD (shallow clones), Docker builds, or serverless environments
- Alternative: pre-computed version manifest (requires manual maintenance) or database-backed (adds ops complexity)

**Decision:**
Keep Git-tag approach for MVP. Fallback gracefully if Git unavailable:
- **Normal case** (Git available): Read tags at build time → generate version switcher
- **Fallback case** (no Git): Single version, no switcher shown; routes like `/docs/guide` still work

**Implementation:**
1. At build time, attempt to read Git tags via `git describe --tags` or similar
2. If Git unavailable or no tags: set `versions = { available: ['main'], default: 'main' }`
3. Version switcher UI only renders if `versions.available.length > 1`
4. Documentation: explain fallback behavior for Docker/serverless users

**Alternatives Considered:**
- Config-file approach (`versions.json` committed): Works everywhere, but manual maintenance
- Database-backed (`PostgreSQL`): Most flexible, but overkill for MVP; adds ops burden
- Shallow clone workaround: Ask users to `fetch --unshallow`; poor UX

**Consequences:**
- ✅ Leverages Git workflows; familiar to developers
- ✅ Works for Vercel, self-hosted, most CI/CD setups
- ⚠️ Serverless / Docker: No version switcher (acceptable trade-off for MVP)
- ⚠️ Requires clear documentation of fallback behavior

**Deferred to v1.0:** Dynamic version management (add/remove versions without rebuild), database-backed versioning.

**Related Docs:** `docs/planning/mvp_phase02of02.md` (D2.5), `docs/FEATURE-DEPENDENCIES.md`

---

## ADL-011: Testing Strategy — Hybrid (TDD for Critical Path, Iterate for UI)

**Date:** 2025-12-23
**Status:** Accepted
**Context:**
- Phase 01 has tight 3-week timeline
- D1.1 (content parsing) is critical path; bugs block D1.2, D1.3, D1.4
- D1.4 (components) are UI; design may evolve; rigid tests slow iteration

**Decision:**
Use hybrid approach to balance speed and safety:

**Week 1–2:**
- **TDD for D1.1 (content parsing)**: Write tests first → implement → refactor
  - Why: Critical path; clear contracts (parse Markdown, extract frontmatter, generate TOC)
  - Tests drive clean API design; prevent bugs that block downstream
- **Implement-then-test for D1.2, D1.3, D1.4**: Code first → tests after
  - Why: UI and utilities evolve with design; TDD too rigid
  - Tests ensure functionality; can refactor once patterns emerge

**Week 3:**
- Write missing tests to reach coverage targets (≥70% for `src/lib/`, ≥60% for components)
- Before Phase 02, ensure all critical code paths have tests

**Alternatives Considered:**
- Pure TDD: Too slow for 3-week timeline; overkill for UI
- No tests until Phase 02: High risk; bugs discovered too late
- Test-after-everything: Better pace, but risky for critical path (D1.1)

**Consequences:**
- ✅ Fast initial velocity; confidence on critical path
- ✅ Tests written while code fresh (easier refactor in Week 3)
- ✅ Achievable 70–80% coverage target
- ⚠️ Requires discipline: don't skip tests "just this once"
- ⚠️ D1.1 TDD may feel slow initially; pays off in quality

**Coverage Targets:**
- `src/lib/` modules (content, search, navigation): ≥70%
- `src/components/` (React): ≥60%
- Tests run in <10s; CI fails if below threshold

**Related Docs:** `docs/planning/mvp_phase01of02.md` (D1.8), `docs/QUICK-REFERENCE.md` (testing tips)

---

## ADL-012: Accessibility — WCAG 2.1 Level AA (US ADA + EU EN 301 549 Compliance)

**Date:** 2025-12-23
**Status:** Accepted
**Context:**
- EmberDocs targets "good UX for all" (not disability-specific)
- US ADA Section 508 + EU EN 301 549 legally require WCAG 2.1 Level AA minimum
- Team has no accessibility specialist; will self-teach and iterate

**Decision:**
Implement **WCAG 2.1 Level AA** as MVP target. Phase 02 Week 1 (D2.2) includes 3–5 day accessibility audit and fixes.

**Level AA Requirements:**
- Color contrast ≥ 4.5:1 for text, ≥ 3:1 for UI components
- Keyboard navigation: Tab, Shift+Tab, Enter, Escape work everywhere
- ARIA labels: Buttons, landmarks, form fields properly labeled
- Focus visible: Clear focus indicator on keyboard nav
- Responsive: Works on 375px–1920px viewports
- **Target Lighthouse accessibility score ≥ 95**

**Not Included (Defer to v1.0):**
- Level AAA (color contrast ≥ 7:1, captions, plain language, advanced ARIA)
- Dyslexia-friendly fonts, low-motion variants, high-contrast mode

**Implementation Plan:**
1. **During Phase 01:** Build with accessibility in mind (semantic HTML, ARIA basics)
2. **Phase 02 Week 1:** Full audit using axe, WAVE, Lighthouse; fix violations
3. **Testing:** Manual keyboard nav + screen reader testing (NVDA/JAWS if possible)

**No Specialist Needed:** WCAG 2.1 AA is well-documented; WebAIM and A11y guides provide checklists. Self-teach as you build.

**Alternatives Considered:**
- Level A only: Too low; doesn't meet legal requirements
- Level AAA: 5–10 days extra; overkill for MVP; can add in v1.0
- Skip accessibility entirely: Legal risk; poor UX for 15% of users

**Consequences:**
- ✅ Meets US/EU legal requirements
- ✅ Improves UX for color-blind, low-vision, keyboard-only, motor disability users
- ✅ No specialist needed; team learns as goes
- ⚠️ Phase 02 Week 1 requires 3–5 days for audit/fixes (already budgeted)
- ⚠️ May discover issues late; escalate to Phase 02 vs. Phase 01 if needed

**Legal Compliance:** Consult legal counsel if operating in regulated industry. For general SaaS, WCAG 2.1 AA is standard and defensible.

**Related Docs:** `docs/planning/mvp_phase02of02.md` (D2.2), WebAIM guides, WCAG 2.1 spec

---

## ADL-013: Proprietary Core License (Source-Available) + GPLv3 SDK Boundary

**Date:** 2025-12-28  
**Status:** Accepted
**Context:**
- EmberDocs core is intended to be free to use and self-host while restricting redistribution of the core framework.
- The project needs a clear boundary for an open-source Plugin SDK.
- Documentation and marketing must reflect the license model accurately to avoid confusion.

**Decision:**
- **Core framework:** Proprietary source-available license (everything outside `sdk/`). See `LICENSE`.
- **Plugin SDK:** GPLv3 (`sdk/`). See `sdk/LICENSE`.
- The core framework must not depend on code within `sdk/` to keep licensing boundaries clear.
- Docs and marketing must not describe the core framework as open source.

**Alternatives Considered:**
- AGPL-3.0 core: permits redistribution and forking under AGPL terms, which conflicts with redistribution restrictions.
- MIT/Apache core: too permissive for the project's goals.
- Dual licensing: increases operational and legal overhead.

**Consequences:**
- ✅ Clear boundary between proprietary core and GPLv3 SDK
- ✅ Free-to-self-host core remains available to users
- ✅ Less risk of license messaging drift across docs and marketing
- ⚠️ Requires discipline to keep SDK and core dependencies isolated
- ⚠️ Requires clear contributor guidance on redistribution restrictions

**Related Docs:** `LICENSE`, `docs/EMBERDOCS-LICENSING.md`, `sdk/README.md`, `NOTICES.md`

---

## Decisions in Review / Under Consideration

- **API Versioning:** Strategy for backward compatibility once public API ships. To be decided in Beta phase.
- **Real-time Indexing:** Webhook-based search updates for users who want live doc changes reflected immediately. To be decided in v1.0.

---

## How to Add a New Decision

When a significant architectural decision is made:

1. Create a new ADL entry with the next available number (ADL-NNN)
2. Fill in: Date, Status, Context, Decision, Alternatives, Consequences
3. Link to relevant spec documents and phase plans
4. Post decision summary in team channels / PR for visibility
5. Update this document in a follow-up commit

**Status values:** `Proposed` | `Accepted` | `Deprecated` | `Superseded by ADL-NNN`

