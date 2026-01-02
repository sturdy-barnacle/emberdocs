## Summary

**What changed and why?**

Describe the changes in 1–3 sentences. Include the "why" (what problem does this solve?).

- [ ] Summary is clear and includes rationale

**Linked issues:**
- Fixes #
- Relates to #

---

## Testing

All tests must pass locally before submitting. Use the checklist below:

- [ ] `npm run lint` — passed (ESLint + Prettier)
- [ ] `npm run typecheck` — passed (TypeScript strict mode)
- [ ] `npm run test` — passed (Jest unit tests)
- [ ] `npm run build` — passed (production build succeeds)

**Manual testing:**
- [ ] Feature tested locally (`npm run dev`)
- [ ] Responsive design checked (mobile 375px, tablet 768px, desktop 1280px)
- [ ] Browser console has no errors/warnings

**If you skipped any tests, justify here:**
(e.g., "Skipped X because Y; will fix in follow-up PR #42")

---

## Documentation

Documentation is required for most PRs. Check the boxes that apply:

### Progress Log (Required for all PRs)
- [ ] Daily progress log created in `dev-docs/progress/YYYY_MM_DD_progress.md`
  - Include: work summary, related PRs, any blockers, next steps

**Example:**
```markdown
# Progress: 2025-12-23

## Summary
- ✅ Implemented error handling module (D2.1)
- ✅ Created ARCHITECTURE-DECISIONS.md ADL

## Work Done
...

## Related PRs
- #123: ADL for design decisions
```

### Phase Plan Updates (If scope changed)
- [ ] `dev-docs/planning/mvp_phase01of02.md` updated with deliverable changes (if applicable)
- [ ] `dev-docs/planning/mvp_phase02of02.md` updated (if applicable)
- [ ] Exit criteria reviewed for go/no-go status

**Example:** "Updated D1.3 acceptance criteria per feedback in #42"

### User-Facing Documentation (If UI/behavior changed)
- [ ] `dev-docs/Setup.md` updated (setup/installation changes)
- [ ] `dev-docs/Deployment.md` updated (deployment steps changed)
- [ ] `dev-docs/Configuration.md` updated (new config options)
- [ ] `dev-docs/Troubleshooting.md` updated (new error cases documented)
- [ ] `CHANGELOG.md` updated under `[Unreleased]` section

### Developer Documentation (If architecture/code structure changed)
- [ ] `docs/ARCHITECTURE-DECISIONS.md` updated (new ADL entry if major decision)
- [ ] `docs/emberdocs-technical-spec.md` updated (architecture changes)
- [ ] TypeScript JSDoc comments added to exported functions (or updated)
- [ ] `docs/QUICK-REFERENCE.md` updated (if new npm script or pattern)
- [ ] `AGENTS.md` or `claude.md` updated (if process/style changes)

### Changelog (All PRs)
- [ ] `CHANGELOG.md` updated under `[Unreleased]` with feature/fix/change
  - Format: `- Added ..., Fixed ..., Changed ...` (see CHANGELOG.md for examples)

---

## Screenshots / Demo (if UI changes)

If this PR includes UI changes, provide evidence:

- [ ] Screenshots of before/after (for CSS/layout changes)
- [ ] Loom video walkthrough (for complex interactions, ~1 min video)
- [ ] GIF of responsive design (mobile, tablet, desktop)

Alternatively, link to a Vercel preview: `https://emberdocs-pr-XX.vercel.app/`

---

## Checklist Before Submitting

- [ ] All tests pass locally (`npm run check`)
- [ ] No console errors/warnings in dev mode
- [ ] Commit messages are clear and imperative (e.g., "Add error handling module")
- [ ] Progress log created in `dev-docs/progress/`
- [ ] Relevant docs updated (user or developer)
- [ ] Changelog updated under `[Unreleased]`
- [ ] No unrelated changes (scope-focused)

---

## Questions or Blockers?

If you need help:
1. Check `docs/QUICK-REFERENCE.md` for common tasks
2. Review existing PRs for similar changes
3. Ask in the GitHub discussion or open an issue
4. Refer to `AGENTS.md` or `claude.md` for contributor guidelines


