# Marketing and Documentation Fact-Check Report

**Date:** 2025-01-27  
**Status:** Complete Review  
**Reviewer:** AI Assistant

## Executive Summary

This report documents a comprehensive fact-check of all marketing claims and documentation statements across the EmberDocs project. The review covers landing pages (all themes), documentation pages, README, technical specifications, and comparison tables.

**Key Findings:**
- **Critical Issues:** 3 claims that are factually incorrect or misleading
- **Important Issues:** 5 claims that need qualification or clarification
- **Minor Issues:** 3 claims that are aspirational but not clearly marked

---

## 1. Setup Time Claims

### Claims Found
- "2 minutes" setup time (Hero components, comparison table)
- "Get up and running in under 2 minutes" (README.md)
- "Beautiful docs in 2 minutes. Zero config. Works everywhere." (light theme hero)

### Verification Results

**✅ ACCURATE (with qualification):**
- `.env.local` setup is truly optional - verified in `src/lib/config.ts` (all config has defaults)
- `docs/examples/` directory exists by default (verified: directory exists with sample content)
- Search index build is NOT required for first run (README states: "automatically built during production builds")

**⚠️ NEEDS QUALIFICATION:**
- **Actual setup time:** The claim of "2 minutes" is optimistic but achievable for experienced developers with good internet:
  - `git clone`: ~5-10 seconds (depends on network)
  - `npm install`: ~1-2 minutes (depends on network speed and system performance)
  - `npm run dev`: ~5-10 seconds to start
  - **Total: ~1.5-2.5 minutes** (realistic range)
  
- **Issue:** The claim doesn't account for:
  - Users with slower internet connections
  - First-time Node.js users who need to install Node.js first
  - Users who need to understand the setup process

**Recommendation:**
- **Priority:** Important
- **Action:** Qualify the claim with "typically 2 minutes" or "2 minutes (with Node.js 18+ installed)"
- **Files to update:**
  - `src/components/landing/Hero.tsx` (all themes)
  - `src/app/page.tsx` (comparison table)
  - `README.md`

---

## 2. Search Performance Claims

### Claims Found
- "<50ms" search latency (Hero stats, Features components)
- "Client-side search returns results in under 50ms" (light theme)
- "Find anything in milliseconds" (monochrome theme)
- "<50ms FlexSearch" (dark theme tech stack)

### Verification Results

**❌ INCONSISTENT WITH ARCHITECTURE DECISION:**
- **ADL-009** (Architecture Decision Log) explicitly sets target as **"<100ms per query on 1000 docs"**
- Marketing claims state **"<50ms"** which is more aggressive than the ADL target
- CHANGELOG.md states: "Search performance: <50ms for typical queries" (measured, not aspirational)

**✅ VERIFIED:**
- FlexSearch is client-side (verified in `src/components/SearchPalette.tsx` - builds index on mount)
- No external API calls (verified: all search happens client-side)
- Search index is pre-built at build time (verified in `src/lib/search.ts`)

**Recommendation:**
- **Priority:** Important
- **Action:** Align marketing claims with ADL-009 target OR update ADL-009 to reflect <50ms target
- **Options:**
  1. Change marketing claims to "<100ms" to match ADL-009
  2. Update ADL-009 to "<50ms" if measurements support it
  3. Qualify claims: "<50ms for typical queries, <100ms for large sites"
- **Files to update:**
  - `src/components/landing/Hero.tsx` (all themes)
  - `src/components/landing/Features.tsx` (light theme)
  - `docs/ARCHITECTURE-DECISIONS.md` (ADL-009) - if updating target

---

## 3. Zero Config Claims

### Claims Found
- "Zero config" (comparison table, Features components)
- "No config files, no manual setup" (light theme)
- "No complex configuration" (monochrome theme)
- "Zero-config documentation framework" (dark theme hero)

### Verification Results

**✅ ACCURATE:**
- `.env.local` is truly optional (verified: all config has sensible defaults in `src/lib/config.ts`)
- `docs/examples/` directory exists by default (verified: directory exists)
- No config files required (verified: no `emberdocs.config.js` or similar required)
- Works immediately after `npm install` and `npm run dev`

**⚠️ MINOR CLARIFICATION NEEDED:**
- "Zero config" is accurate for basic usage
- Users may want to customize branding, theme, content directory, etc. (all optional)
- Documentation correctly states configuration is optional

**Recommendation:**
- **Priority:** Minor
- **Action:** No changes needed - claims are accurate
- **Note:** The "zero config" claim is well-supported by the implementation

---

## 4. Git Versioning Claims

### Claims Found
- "Automatic version detection from Git tags" (monochrome Features)
- "Git Native - Push to main, docs deploy automatically" (light theme)
- "Git Versioning - Automatic version detection from Git tags. No manual configuration needed" (monochrome)
- "Git-tag based versioning with fallback to single version" (README)

### Verification Results

**✅ PARTIALLY IMPLEMENTED:**
- `detectVersions()` function exists in `src/lib/navigation.ts` and works correctly
- Function detects Git tags and falls back gracefully if Git unavailable
- Version switcher component exists (`src/components/VersionSwitcher.tsx`)

**❌ NOT FULLY IMPLEMENTED:**
- **CHANGELOG.md explicitly states:** "Version detection/routing not yet implemented (planned for Phase 02)"
- Version routing is NOT implemented in `src/app/docs/[...slug]/page.tsx` (no version parameter in routes)
- Version switcher is NOT used in documentation pages (not imported or rendered)
- "Push to main, docs deploy automatically" is misleading - no CI/CD automation is mentioned or implemented

**Recommendation:**
- **Priority:** Critical
- **Action:** 
  1. Remove or qualify "automatic deployment" claims (light theme Features)
  2. Update claims to reflect current implementation status: "Git versioning (detection implemented, routing planned for Phase 02)"
  3. Clarify that version detection works but version routing/switching is not yet implemented
- **Files to update:**
  - `src/components/landing/Features.tsx` (light theme: "Push to main, docs deploy automatically")
  - `src/components/landing/Features.tsx` (monochrome: "Automatic version detection" - needs qualification)
  - `README.md` (Git-Native Versioning claim needs qualification)

---

## 5. CLI Tool Claims

### Claims Found
- References to `npx emberdocs init` in technical spec (`docs/emberdocs-technical-spec.md`)
- Mockups show CLI installation
- User stories mention "Future: MVP Phase 02 — CLI tool"

### Verification Results

**❌ NOT IMPLEMENTED:**
- No `bin` field in `package.json` (CLI tool not available)
- No CLI scripts in `src/` directory structure
- `npx emberdocs` is NOT available
- Roadmap shows CLI tool planned for Phase 02 (Weeks 7-12)

**✅ DOCUMENTED AS FUTURE:**
- User stories correctly state "Future: MVP Phase 02"
- Technical spec describes CLI but doesn't claim it's available
- Mockups are reference designs, not current implementation

**Recommendation:**
- **Priority:** Important
- **Action:** 
  1. Verify technical spec doesn't claim CLI is currently available (review `docs/emberdocs-technical-spec.md`)
  2. Ensure all references to CLI are clearly marked as "planned" or "future"
- **Files to review:**
  - `docs/emberdocs-technical-spec.md` (CLI section - verify it's marked as planned)
  - Mockup files (if they claim CLI is available, add disclaimers)

---

## 6. Technology Stack Claims

### Claims Found
- "Next.js 16" (dark theme tech stack, README)
- "TypeScript 5+" (README)
- "FlexSearch" (multiple locations)
- "Tailwind CSS" (dark theme tech stack)
- "PostgreSQL 14+, Prisma ORM" (README - but is this implemented?)

### Verification Results

**✅ VERIFIED:**
- Next.js: `package.json` shows `"next": "^16.1.1"` ✅
- TypeScript: `package.json` shows `"typescript": "^5.9.3"` ✅
- FlexSearch: `package.json` shows `"flexsearch": "^0.8.212"` ✅ (used in `src/components/SearchPalette.tsx`)
- Tailwind CSS: `package.json` shows `"tailwindcss": "^4.1.18"` ✅

**❌ NOT IMPLEMENTED:**
- **PostgreSQL 14+, Prisma ORM:** NOT found in codebase
  - No Prisma dependency in `package.json`
  - No database code in `src/`
  - `package.json` has `"db:setup": "echo \"Add database setup steps in scripts/db-setup.sh\""` (placeholder)
  - README lists PostgreSQL/Prisma in "Technology Stack" table but they're not used

**Recommendation:**
- **Priority:** Critical
- **Action:** Remove PostgreSQL/Prisma from README technology stack table
- **Files to update:**
  - `README.md` (Technology Stack section - remove Database row)

---

## 7. Comparison Table Claims

### Claims Found (Why EmberDocs? section)
- Setup time: "2 minutes" vs "15 minutes" (Docusaurus) vs "5 minutes" (GitBook)
- Zero config: ✓ vs ✗ vs "Partial"
- Self-hosted (free): ✓ vs ✓ vs ✗
- Privacy-first: ✓ vs ✗ vs ✗
- Drop-in integration: ✓ vs ✗ vs ✗

### Verification Results

**✅ EMBERDOCS CLAIMS VERIFIED:**
- Setup time: See Section 1 (needs qualification but generally accurate)
- Zero config: ✅ Verified (Section 3)
- Self-hosted (free): ✅ Verified (license allows self-hosting)
- Privacy-first: ✅ Verified (Section 8)
- Drop-in integration: ⚠️ Needs definition clarification

**⚠️ COMPETITOR RESEARCH:**
- External research needed to verify Docusaurus and GitBook claims
- "Drop-in integration" needs clear definition - what does this mean for EmberDocs?

**Recommendation:**
- **Priority:** Important
- **Action:**
  1. Define "drop-in integration" clearly
  2. Research and verify competitor claims (Docusaurus 15 min, GitBook 5 min setup)
  3. Ensure "drop-in integration" claim is accurate for EmberDocs
- **Files to update:**
  - `src/app/page.tsx` (comparison table - verify competitor claims)

---

## 8. Privacy-First Claims

### Claims Found
- "No analytics by default. No cookies. No tracking. GDPR compliant out of the box" (light theme)
- "Privacy-first" (comparison table)
- "No tracking, no external services, works offline" (search features)

### Verification Results

**✅ VERIFIED:**
- No analytics code found in codebase (searched for: analytics, tracking, gtag, ga(, google-analytics)
- No cookies used (searched codebase - only localStorage for theme preference and recent searches)
- Search is truly client-side (verified: FlexSearch builds index client-side, no external API calls)
- No external services required for core functionality

**⚠️ GDPR COMPLIANCE CLAIM:**
- "GDPR compliant out of the box" is a strong legal claim
- No privacy policy found in codebase
- No data handling documentation found
- Only localStorage usage (theme preference, recent searches) - minimal data collection
- **Recommendation:** Either add privacy policy/documentation OR qualify the GDPR claim

**Recommendation:**
- **Priority:** Important
- **Action:**
  1. Add privacy policy or data handling documentation
  2. OR qualify GDPR claim: "Privacy-first architecture (no tracking, no external services)"
- **Files to update:**
  - `src/components/landing/Features.tsx` (light theme - GDPR claim)

---

## 9. Theme Availability Claims

### Claims Found
- "Dark/light themes" (README)
- "Theme options: dark (default), light, monochrome" (README)
- "Dark theme first" (README)

### Verification Results

**✅ VERIFIED:**
- All three themes implemented (verified in `src/app/globals.css`):
  - `[data-theme='dark']` ✅
  - `[data-theme='light']` ✅
  - `[data-theme='monochrome']` ✅
- Theme toggle works (verified in `src/components/ThemeToggle.tsx`)
- Default theme is dark (verified in `src/lib/config.ts`: `EMBERDOCS_THEME || 'dark'`)
- Monochrome theme documented in `user-docs/Setup.md`

**Recommendation:**
- **Priority:** None
- **Action:** No changes needed - all claims are accurate

---

## 10. Performance Targets

### Claims Found
- "<50ms" search (multiple locations) - See Section 2
- "<1s" initial load (README performance targets)
- "Lighthouse Score: 100/100/100/100" (README)

### Verification Results

**✅ SEARCH PERFORMANCE:**
- See Section 2 (inconsistency with ADL-009)

**⚠️ LIGHTHOUSE SCORE:**
- **Claim:** "Lighthouse Score: 100/100/100/100" (README Performance Targets table)
- **Actual:** CHANGELOG.md states "Lighthouse scores: accessibility ~90, performance ~85"
- **Issue:** Target (100/100/100/100) vs measured (~90 accessibility, ~85 performance)
- **Status:** Aspirational target, not current achievement

**Recommendation:**
- **Priority:** Important
- **Action:** 
  1. Qualify Lighthouse claim: "Target: 100/100/100/100 (Current: ~90 accessibility, ~85 performance)"
  2. OR separate "Targets" from "Current Performance" in README
- **Files to update:**
  - `README.md` (Performance Targets section)

---

## 11. Feature Claims

### Claims Found
- "Mobile First" / "Mobile Optimized" (multiple locations)
- "Free Forever" / "100% Free to self-host" (Hero stats)
- "Actually Free - Full-featured OSS" (light theme)
- "No Lock-in - Your markdown files are portable" (monochrome)

### Verification Results

**✅ MOBILE RESPONSIVE:**
- Verified: Multiple `@media (max-width: 768px)` breakpoints in CSS files
- Mobile menu toggle implemented
- Responsive design confirmed

**✅ LICENSE VERIFICATION:**
- License file (`LICENSE`) allows self-hosting ✅
- License is "source-available" (proprietary, not open source)
- **Issue:** Light theme claims "Full-featured OSS" but license is source-available, not OSS

**✅ MARKDOWN PORTABILITY:**
- Verified: Uses standard Markdown files (no proprietary formats)
- Files are portable (can be used with other tools)

**Recommendation:**
- **Priority:** Critical
- **Action:** 
  1. Fix "OSS" claim - change to "source-available" or "free to self-host"
  2. Files to update:
     - `src/components/landing/Features.tsx` (light theme: "Actually Free - Full-featured OSS")

---

## Summary of Required Corrections

### Critical Priority (Must Fix)

1. **Git Versioning - Automatic Deployment Claim**
   - **File:** `src/components/landing/Features.tsx` (light theme)
   - **Issue:** "Push to main, docs deploy automatically" - no CI/CD mentioned
   - **Fix:** Remove or qualify: "Git-native versioning (detection implemented, routing planned)"

2. **PostgreSQL/Prisma in Technology Stack**
   - **File:** `README.md`
   - **Issue:** Lists PostgreSQL/Prisma but not implemented
   - **Fix:** Remove Database row from Technology Stack table

3. **"OSS" Claim vs Source-Available License**
   - **File:** `src/components/landing/Features.tsx` (light theme)
   - **Issue:** Claims "Full-featured OSS" but license is source-available
   - **Fix:** Change to "Full-featured, free to self-host" or "Source-available core"

### Important Priority (Should Fix)

4. **Search Performance Inconsistency**
   - **Files:** `src/components/landing/Hero.tsx`, `src/components/landing/Features.tsx`
   - **Issue:** Marketing claims "<50ms" but ADL-009 target is "<100ms"
   - **Fix:** Align claims with ADL-009 OR update ADL-009

5. **Git Versioning Implementation Status**
   - **Files:** `src/components/landing/Features.tsx` (monochrome), `README.md`
   - **Issue:** Claims "automatic version detection" but routing not implemented
   - **Fix:** Qualify: "Version detection implemented, routing planned for Phase 02"

6. **Lighthouse Score Target vs Actual**
   - **File:** `README.md`
   - **Issue:** Claims "100/100/100/100" but actual is "~90 accessibility, ~85 performance"
   - **Fix:** Separate targets from current performance or qualify the claim

7. **GDPR Compliance Claim**
   - **File:** `src/components/landing/Features.tsx` (light theme)
   - **Issue:** Strong legal claim without privacy policy
   - **Fix:** Add privacy policy OR qualify: "Privacy-first architecture"

8. **Setup Time Qualification**
   - **Files:** `src/components/landing/Hero.tsx`, `src/app/page.tsx`, `README.md`
   - **Issue:** "2 minutes" doesn't account for all scenarios
   - **Fix:** Qualify: "typically 2 minutes (with Node.js 18+ installed)"

### Minor Priority (Nice to Have)

9. **Comparison Table Competitor Verification**
   - **File:** `src/app/page.tsx`
   - **Issue:** Competitor claims (Docusaurus 15 min, GitBook 5 min) need verification
   - **Fix:** Research and verify competitor setup times

10. **"Drop-in Integration" Definition**
    - **File:** `src/app/page.tsx`
    - **Issue:** Term needs clear definition
    - **Fix:** Define what "drop-in integration" means for EmberDocs

---

## Files Requiring Updates

### Critical Updates
1. `src/components/landing/Features.tsx` (2 issues: OSS claim, Git deployment claim)
2. `README.md` (2 issues: PostgreSQL/Prisma, Lighthouse score)

### Important Updates
3. `src/components/landing/Hero.tsx` (search performance, setup time)
4. `src/components/landing/Features.tsx` (Git versioning qualification)
5. `src/app/page.tsx` (setup time, comparison table)
6. `docs/ARCHITECTURE-DECISIONS.md` (ADL-009 - if updating search target)

### Minor Updates
7. Comparison table competitor research (external verification needed)

---

## Verification Methodology

1. **Code Review:** Verified implementation matches claims
2. **Documentation Review:** Checked all markdown files for claims
3. **Cross-Reference:** Compared marketing claims with technical specs and ADL
4. **File System Check:** Verified directory structure and file existence
5. **Dependency Check:** Verified package.json matches technology claims

---

## Conclusion

The majority of marketing and documentation claims are accurate or need minor qualification. However, there are **3 critical issues** that must be addressed:

1. Git versioning claims overstate current implementation
2. Technology stack includes unimplemented technologies (PostgreSQL/Prisma)
3. License terminology mismatch ("OSS" vs "source-available")

All critical and important issues should be addressed before public release to maintain credibility and avoid misleading users.

