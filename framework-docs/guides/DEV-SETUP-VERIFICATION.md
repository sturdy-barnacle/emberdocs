# Local Development Setup Verification

This checklist ensures your local environment is properly configured for EmberDocs development. Run through these items when first cloning the repository or after major dependency updates.

---

## System Requirements

Before starting, verify you have:

- **Node.js:** v18+ (check: `node --version`)
- **npm:** v9+ (check: `npm --version`)
- **Git:** v2.30+ (check: `git --version`)
- **Operating System:** macOS, Linux, or Windows (WSL2)

If any are missing, install from:
- [Node.js](https://nodejs.org/) — LTS recommended
- Git — included with Xcode on macOS or [git-scm.com](https://git-scm.com/)

---

## Checklist: Initial Clone & Setup

Follow these steps to set up a fresh development environment.

### [ ] Step 1: Clone Repository

```bash
git clone https://github.com/sturdy-barnacle/emberdocs.git
cd emberdocs
```

**Verify:**
```bash
git remote -v
# Should show: origin https://github.com/sturdy-barnacle/emberdocs.git
```

### [ ] Step 2: Check Node/npm Versions

```bash
node --version      # Should be v18+
npm --version       # Should be v9+
```

**If versions are too old:**
- Update Node.js from [nodejs.org](https://nodejs.org/)
- npm automatically updates with Node (or `npm install -g npm@latest`)

### [ ] Step 3: Install Dependencies

```bash
npm install
```

**Expected:**
- `node_modules/` folder created
- `package-lock.json` updated if needed
- No errors in console (warnings OK)

**Troubleshooting:**
- If timeout errors: `npm install --legacy-peer-deps`
- If permission errors: `sudo chown -R $(whoami) ~/.npm`
- Clear cache: `npm cache clean --force && npm install`

### [ ] Step 4: Create Environment Variables

```bash
cp .env.example .env.local
```

**Verify:**
```bash
cat .env.local
# Should see: NEXT_PUBLIC_SITE_NAME=EmberDocs
```

**Never commit `.env.local`** (it's in .gitignore)

### [ ] Step 5: Verify Git Configuration

```bash
git config --list | grep -E "user.name|user.email"
```

**If missing, configure:**
```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

---

## Checklist: Build & Test Verification

Run these commands to verify the build pipeline works.

### [ ] npm run lint (ESLint + Prettier)

```bash
npm run lint
```

**Expected:**
- No errors (exit code 0)
- Output shows files checked

**If errors:**
- `npm run format` to auto-fix formatting
- Fix remaining ESLint errors manually (see error messages)

### [ ] npm run typecheck (TypeScript)

```bash
npm run typecheck
```

**Expected:**
- No errors (exit code 0)
- Output shows "✓ Successfully compiled"

**If errors:**
- Review error message (file:line:col)
- Add type annotations or fix code to match types
- Example error: `src/lib/search.ts:42: Type 'undefined' is not assignable to type 'string'`

### [ ] npm run test (Jest Unit Tests)

```bash
npm run test
```

**Expected:**
- All tests pass (✓ Test Suites: 0 failed, N passed)
- Execution time < 10s
- Coverage report displayed (if configured)

**If tests fail:**
- Read error message for specific test failure
- Check `tests/` folder for test file
- Ensure code matches test expectations
- Run single test: `npm test -- specific.test.ts --verbose`

### [ ] npm run build (Production Build)

```bash
npm run build
```

**Expected:**
- Build completes successfully (exit code 0)
- Output: `.next/` folder created
- Build time: ~30s (for 1000 docs)
- Size: < 10MB (gzipped)

**If build fails:**
- Read error message (often points to problematic file)
- Common issues:
  - TypeScript errors (run `npm run typecheck` first)
  - Missing dependencies (run `npm install`)
  - Next.js configuration issues (check `next.config.mjs`)

### [ ] npm run dev (Development Server)

```bash
npm run dev
```

**Expected:**
- Server starts (message: "Local: http://localhost:3000")
- No errors in console
- Hot reload works (edit file, browser refreshes automatically)

**Verify in browser:**
- Open http://localhost:3000
- Homepage should load with EmberDocs branding
- No console errors (open DevTools: F12 or Cmd+Option+J)

**Stop server:** Press `Ctrl+C` in terminal

### [ ] Full Check (All at Once)

```bash
npm run check
```

**Expected:**
- Runs: lint → typecheck → test → build (in sequence)
- All pass (exit code 0)
- Total time: ~30–40s

**This is what CI runs on every PR.** Always pass before pushing.

---

## Checklist: IDE/Editor Setup

Configure your code editor for best developer experience.

### [ ] VSCode Extensions (Recommended)

If using Visual Studio Code, install:

1. **ESLint** — `dbaeumer.vscode-eslint`
2. **Prettier** — `esbenp.prettier-vscode`
3. **TypeScript** — `ms-vscode.vscode-typescript-next` (optional; built-in usually OK)

**To install:**
1. Open Extensions (Cmd+Shift+X)
2. Search for each extension name
3. Click "Install"

### [ ] Editor Settings

**VSCode:** Create `.vscode/settings.json` (if not present):

```json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  }
}
```

This auto-formats code on save + runs ESLint fixes.

### [ ] TypeScript Configuration

**Verify `tsconfig.json`:**
```bash
cat tsconfig.json | grep -A 2 '"strict"'
# Should show: "strict": true
```

**Your IDE should:**
- Show type errors in editor (red squiggles)
- Provide IntelliSense (autocomplete)
- Warn about `any` types (in strict mode)

---

## Checklist: Git Setup

Ensure Git workflows are smooth.

### [ ] Git Hooks (Optional)

**Note:** Pre-commit hooks are optional. The following is recommended for larger teams.

If `.husky/` folder exists, hooks are configured:

```bash
npm run prepare  # Install Husky hooks
```

This auto-runs `npm run lint` and `npm test` before commits.

### [ ] Branch Strategy

Verify you're on the right branch:

```bash
git branch                 # Show current branch (should be 'main' or 'develop')
git log --oneline -5       # Show recent commits
```

### [ ] Remote Tracking

```bash
git fetch origin           # Sync with remote
git status                 # Should show branch ahead/behind remote
```

---

## Checklist: Documentation & Resources

Verify you can access key documentation.

### [ ] Documentation Files Exist

```bash
ls -la docs/
# Should show: planning/, progress/, ARCHITECTURE-DECISIONS.md, etc.

ls -la dev-docs/
# Should show: Setup.md, Deployment.md, etc.
```

### [ ] README & Contributing Guidelines

```bash
cat README.md | head -20        # Verify README exists
cat AGENTS.md | head -10        # Contributor guidelines
cat claude.md | head -10        # Developer instructions
```

### [ ] Quick Reference Available

```bash
open dev-docs/Quick-Reference.md    # Open in editor/browser
# Should see: Setup, Common Commands, Project Structure, etc.
```

---

## Checklist: Running First Commands

Test that essential npm scripts work.

### [ ] Dev Server (already tested above)

If not done yet:
```bash
npm run dev
# Visit http://localhost:3000 in browser
# Verify homepage loads and no console errors
# Press Ctrl+C to stop
```

### [ ] Create a Test File

Test file watching and hot reload:

```bash
# Edit a component (e.g., src/app/page.tsx)
# Change text, save (Cmd+S)
# Verify browser auto-refreshes with your change
```

### [ ] Run Tests in Watch Mode

```bash
npm test -- --watch
# Should show "Tests Watching" mode
# Make a test change, save
# Verify tests re-run automatically
# Press 'q' to quit
```

### [ ] Check Lint on a File

```bash
# Edit src/app/page.tsx and add: const x = 1;
npm run lint
# Should warn: "x is assigned a value but never used" (ESLint)

# Fix with formatter
npm run format
# Variable should be removed (Prettier)
```

---

## Troubleshooting

### Common Issues & Fixes

#### Issue: "npm: command not found"
**Fix:** Node.js not installed. Download from [nodejs.org](https://nodejs.org/) and install.

#### Issue: "EACCES: permission denied" during npm install
**Fix:** Run `sudo chown -R $(whoami) ~/.npm` then `npm install` again.

#### Issue: Build fails with "TypeScript error"
**Fix:** Run `npm run typecheck` to see full error. Fix type issues in reported files.

#### Issue: Dev server won't start ("Port 3000 already in use")
**Fix:** Kill existing process with `lsof -i :3000` or use different port: `npm run dev -- -p 3001`.

#### Issue: Tests fail but code looks correct
**Fix:** Ensure latest deps: `npm install`. Check test file for setup requirements (e.g., mocks).

#### Issue: File changes don't auto-reload in dev server
**Fix:** Check if Watchman is installed (macOS): `brew install watchman`. Or restart `npm run dev`.

#### Issue: ESLint/Prettier conflicts
**Fix:** Run `npm run format` first, then `npm run lint`. If still conflicting, check `.prettierrc` and `.eslintrc.json`.

---

## Verification Checklist (Summary)

Print this section and check off each item:

- [ ] Node.js v18+ installed (`node --version`)
- [ ] npm v9+ installed (`npm --version`)
- [ ] Repository cloned (`git clone ...`)
- [ ] Dependencies installed (`npm install`)
- [ ] `.env.local` created (`cp .env.example .env.local`)
- [ ] Lint passes (`npm run lint`)
- [ ] TypeScript passes (`npm run typecheck`)
- [ ] Tests pass (`npm test`)
- [ ] Build succeeds (`npm run build`)
- [ ] Dev server starts (`npm run dev`)
- [ ] VSCode extensions installed (ESLint, Prettier)
- [ ] Documentation files accessible
- [ ] `npm run check` passes (all-in-one)
- [ ] Git configured with user.name/user.email
- [ ] Git remote points to correct repo (`git remote -v`)

**If all items checked:** ✅ Setup complete! You're ready to develop.

---

## Next Steps After Verification

Once setup is verified:

1. **Read the docs:**
   - Start with `dev-docs/Quick-Reference.md` for common commands
   - Read `framework-docs/planning/mvp_phase01of02.md` to understand Phase 01 scope

2. **Explore the codebase:**
   - `src/app/page.tsx` — homepage (great starting point)
   - `src/lib/` — utility modules (content, search, navigation)
   - `tests/` — test examples

3. **Make a small change:**
   - Edit `src/app/page.tsx` (change a heading)
   - Run `npm run dev` and verify it appears in browser
   - Commit with `git commit -am "Test: verify dev setup"`

4. **Check out a feature branch:**
   - `git checkout -b feature/test-branch`
   - Make changes
   - Run `npm run check` to verify all tests pass

5. **Create a progress log:**
   - Create `framework-docs/progress/YYYY_MM_DD_progress.md`
   - Document what you did and what you'll do next

---

## Getting Help

If you get stuck:

1. **Check docs:** `dev-docs/Quick-Reference.md` or `AGENTS.md`
2. **Google error message:** Most Node/npm errors have Stack Overflow answers
3. **Ask team:** Open GitHub issue or discussion
4. **Clean & retry:** `rm -rf node_modules && npm install`

