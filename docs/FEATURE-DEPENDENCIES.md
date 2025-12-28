# Feature Dependencies & Implementation Order

This document maps dependencies between features to guide implementation sequencing and identify blockers.

---

## Phase 01 Dependency Graph

```
┌─────────────────────────────────────────────────────────┐
│                   PHASE 01: Core Engine                 │
│                    (Weeks 1–3)                          │
└─────────────────────────────────────────────────────────┘

Week 1: Foundation
  ├─ D1.1: Content Pipeline
  │   ├─ Markdown/MDX parsing
  │   ├─ Frontmatter extraction
  │   └─ TOC generation
  ├─ Base Layout (Layout.tsx)
  ├─ Theme Toggle Component
  └─ CSS Variables & Dark/Light Theme

Week 2: Navigation & Search (depends on D1.1)
  ├─ D1.2: Navigation Generator
  │   └─ (requires: parsed content from D1.1)
  ├─ D1.3: Search Indexing
  │   └─ (requires: parsed content from D1.1)
  ├─ D1.4: Components
  │   ├─ Doc Page Component
  │   │   └─ (requires: D1.1 content parsing, D1.2 nav)
  │   ├─ Search Palette
  │   │   └─ (requires: D1.3 search index)
  │   └─ Breadcrumbs
  │       └─ (requires: D1.2 navigation)
  └─ Responsive Design

Week 3: Polish & Testing (depends on Week 1–2)
  ├─ D1.8: Test Suite
  │   └─ (requires: all modules from Week 1–2)
  ├─ Accessibility Audit (defer details to Phase 02)
  ├─ D1.7: Build & Deploy Setup
  │   └─ (requires: CI/CD pipelines)
  └─ D1.9: Documentation
```

---

## Phase 02 Dependency Graph

```
┌─────────────────────────────────────────────────────────┐
│         PHASE 02: Stabilization & Plugins               │
│              (Weeks 4–6)                                │
│  (Prerequisite: Phase 01 complete & all tests pass)     │
└─────────────────────────────────────────────────────────┘

Week 1: Quality (can run in parallel)
  ├─ D2.1: Error Handling Module
  ├─ D2.2: Accessibility Fixes
  └─ D2.3: Performance Monitoring

Week 2: Extensibility & Versioning
  ├─ D2.4: Plugin System
  │   └─ (depends on D2.1 error handling for isolation)
  ├─ D2.5: Version Detection & Routing
  │   └─ (depends on Phase 01 content/routing stable)
  └─ Sample Plugins (depends on D2.4)

Week 3: Documentation & Deployment
  ├─ D2.6: Documentation
  │   ├─ Dev Docs (depends on D2.4 plugin API, D2.5 versioning)
  │   └─ User Docs (depends on D2.1–D2.5 features)
  ├─ D2.7: Expanded Test Suite
  │   └─ (depends on D2.1–D2.5)
  ├─ D2.8: CI/CD
  │   └─ (depends on Phase 01 build process)
  └─ D2.9: Changelog & Release
```

---

## Feature-by-Feature Dependency List

### Content Pipeline (D1.1) — **CRITICAL PATH**
- **No dependencies** ← Start here!
- **Enables:** Navigation generator (D1.2), Search indexing (D1.3), Doc page rendering (D1.4)
- **Impact:** Blocks 5+ downstream features

### Navigation Generator (D1.2)
- **Depends on:** D1.1 (content discovery)
- **Enables:** Doc page component, breadcrumbs, sidebar nav
- **Blockers:** D1.1 must provide file tree metadata

### Search Indexing (D1.3)
- **Depends on:** D1.1 (parsed content)
- **Enables:** Search palette UI, ⌘K launcher
- **Blockers:** D1.1 must provide content + metadata

### Doc Page Component (D1.4)
- **Depends on:** D1.1 (content), D1.2 (nav), D1.3 (search for context)
- **Enables:** MVP homepage, doc rendering
- **Blockers:** All three dependencies must be stable

### Theme Toggle (D1.5)
- **No dependencies** ← Can start anytime
- **Enables:** UI consistency across all pages
- **No blockers**

### Sample Content (D1.6)
- **Depends on:** D1.1 (parser) to validate content
- **Enables:** Testing for D1.2–D1.4
- **Blockers:** D1.1 should be mostly stable

### Build & Deploy (D1.7)
- **Depends on:** D1.1–D1.6 (all modules)
- **Enables:** CI/CD automation, preview deployments
- **Blockers:** All modules must build successfully

### Test Suite (D1.8)
- **Depends on:** All modules (D1.1–D1.6)
- **Enables:** Confidence in code quality
- **Blocker:** Can write tests in parallel, but requires stable APIs

### Documentation (D1.9)
- **Depends on:** Completed modules (D1.1–D1.6)
- **Enables:** Contributor onboarding, progress tracking
- **Blocker:** APIs must be stable to document

---

### Error Handling (D2.1)
- **Depends on:** Phase 01 complete
- **Enables:** Error boundaries, logging hooks for D2.4 (plugins)
- **No blockers**; can start immediately in Phase 02

### Accessibility (D2.2)
- **Depends on:** Phase 01 UI complete
- **Enables:** WCAG 2.1 Level AA compliance
- **No blockers**; can run in parallel with D2.3

### Performance Monitoring (D2.3)
- **Depends on:** Phase 01 complete
- **Enables:** Performance budgets, Web Vitals tracking
- **No blockers**; can run in parallel with D2.2

### Plugin System (D2.4)
- **Depends on:** Phase 01 stable + D2.1 error handling
- **Enables:** Sample plugins, extensibility testing
- **Blocker:** D2.1 must provide error isolation

### Version Detection (D2.5)
- **Depends on:** Phase 01 routing stable
- **Enables:** Version switcher UI, version-aware routes
- **No blockers** on Phase 01; can design in parallel

### Documentation (D2.6)
- **Depends on:** D2.4 (plugin API) + D2.5 (versioning) for developer docs
- **Depends on:** All Phase 02 features (D2.1–D2.5) for user docs
- **Blocker:** Can write templates early, but needs feature completion for accuracy

### Expanded Testing (D2.7)
- **Depends on:** All Phase 02 modules (D2.1–D2.5)
- **Blocker:** APIs must be stable to test

### CI/CD & Deployment (D2.8)
- **Depends on:** Phase 01 build process + all Phase 02 modules
- **Enabler:** No blockers; can configure in parallel

### Changelog & Release (D2.9)
- **Depends on:** All Phase 02 deliverables
- **Last task** in Phase 02; no blockers

---

## Critical Path Analysis

### Phase 01 Critical Path
```
D1.1 (Content) → D1.2 (Nav) → D1.4 (Doc Page)
               ↘             ↗
                 D1.3 (Search)
```

**Critical dependency:** D1.1 (Content Pipeline)
- If D1.1 is delayed, D1.2, D1.3, D1.4 all blocked
- **Action:** Prioritize D1.1 completion in Week 1
- **Parallel work:** Can start D1.5 (theme) and D1.6 (sample content) while waiting

### Phase 02 Critical Path
```
Phase 01 Complete → D2.1 (Error Handling) → D2.4 (Plugins)
                 → D2.5 (Versioning)     → D2.6 (Docs)
                                         → D2.7 (Tests)
```

**Critical dependency:** Phase 01 stability
- If Phase 01 has bugs, Phase 02 blocked
- **Action:** Fix all Phase 01 bugs before starting Phase 02
- **Parallel work:** D2.2 (accessibility) and D2.3 (performance) can run independently

---

## Implementation Sequencing Recommendations

### Week 1 (Phase 01)
**Priority Order:**
1. **D1.1: Content Pipeline** (highest priority; blocks others)
2. **D1.5: Theme Toggle** (low dependency; quick win)
3. **D1.6: Sample Content** (depends on D1.1; prepare test data)
4. **Base Layout** (D1.4 prerequisite; low complexity)

**Why:** D1.1 is on critical path; D1.5 and D1.6 are quick wins to parallel

### Week 2 (Phase 01)
**Priority Order:**
1. **D1.2: Navigation Generator** (depends on D1.1)
2. **D1.3: Search Indexing** (depends on D1.1)
3. **D1.4: Doc Page & Components** (depends on D1.1, D1.2, D1.3)

**Why:** All depend on D1.1; can parallelize D1.2 and D1.3

### Week 3 (Phase 01)
**Priority Order:**
1. **D1.7: Build & Deploy** (unblocks CI)
2. **D1.8: Test Suite** (depends on all modules)
3. **D1.9: Documentation** (last priority; no downstream impact)

**Why:** D1.7 enables automation; D1.8 builds confidence; D1.9 is documentation

---

### Week 1 (Phase 02)
**All tasks can run in parallel:**
- D2.1, D2.2, D2.3 (no interdependencies)
- Can assign to multiple team members if available

### Week 2 (Phase 02)
**Priority Order:**
1. **D2.4: Plugin System** (depends on D2.1 error handling)
2. **D2.5: Version Detection** (independent; can parallel)
3. **Sample Plugins** (depends on D2.4)

**Why:** D2.4 is on critical path; D2.5 independent

### Week 3 (Phase 02)
**Sequential order:**
1. **D2.6: Documentation** (depends on D2.4, D2.5)
2. **D2.7: Testing** (depends on all modules)
3. **D2.8: CI/CD & Deployment** (can parallel with D2.7)
4. **D2.9: Changelog & Release** (last task)

**Why:** Documentation needs completed features; testing needs stable APIs

---

## Risk Mitigation by Dependency

| Dependency | Risk | Mitigation |
|------------|------|-----------|
| **D1.1 Content → D1.2,D1.3,D1.4** | Parsing bugs delay multiple features | Write D1.1 unit tests early; use well-tested Remark/Rehype libraries |
| **D1.2 Nav → D1.4 Doc Page** | Navigation metadata format changes break components | Define navigation interface in D1.2; freeze for D1.4 implementation |
| **D1.3 Search → D1.4 Components** | Search index too large; bundle bloat | Monitor index size weekly; optimize if > 500KB |
| **Phase 01 → Phase 02** | Phase 01 bugs cause Phase 02 rework | Comprehensive testing in Phase 01 Week 3; strict exit criteria |
| **D2.4 Plugins → D2.6 Docs** | Plugin API unstable; docs become obsolete | Finalize plugin interface early in D2.4; freeze for docs |
| **D2.6 Docs → D2.7 Tests** | Documentation writing delays testing | Create doc templates in advance; distribute docs work |

---

## Dependency Diagram Legend

```
A → B     : A must complete before B can start
A ⟂ B     : A and B are independent; can run in parallel
A ↻ B     : A and B have circular dependency (avoid!)
```

---

## Checklist for Adding New Features

When planning a new feature, ask:

1. **What are my dependencies?**
   - What features must be complete before I can start?
   - What data/APIs do I need from other features?

2. **What features depend on me?**
   - What downstream features will I enable?
   - How stable must my API be?

3. **Can I parallelize?**
   - Are there independent tasks I can delegate?
   - Can I start work in parallel while waiting for dependencies?

4. **What are the risks?**
   - What could go wrong with my dependencies?
   - How can I mitigate delays?

5. **When should I add tests?**
   - Write tests as soon as API is stable
   - Don't wait until end of phase

---

## Related Documents

- **Phase 01 Plan:** `docs/planning/mvp_phase01of02.md` (detailed deliverables D1.1–D1.9)
- **Phase 02 Plan:** `docs/planning/mvp_phase02of02.md` (detailed deliverables D2.1–D2.9)
- **Architecture Decisions:** `docs/ARCHITECTURE-DECISIONS.md` (why we chose these features)
- **Quick Reference:** `docs/QUICK-REFERENCE.md` (developer cheat sheet)

