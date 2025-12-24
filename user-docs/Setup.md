# EmberDocs Setup Guide

Goal: get a runnable EmberDocs instance locally in minutes.

## Prerequisites
- Node.js 18+ and npm.
- Clone the repo and ensure `docs/` is present for sample content.

## Install & Configure
```bash
npm install
cp .env.example .env.local  # add required secrets/keys
```
- Keep `.env.local` private; never commit it.
- Toggle optional integrations (analytics, semantic search) via env flags—defaults should work offline.

## Run Locally
```bash
npm run dev
# or for CI parity
npm run lint && npm run typecheck && npm run test
```
- App will serve on `http://localhost:3000` once `src/` is populated per the technical spec.

## Structure to Know
- `docs/`: developer docs/specs; align new features with these.
- `user-docs/`: user-facing guides (this file).
- `docs/planning/`: phase plans (e.g., `mvp_phase01of02.md`).
- `docs/progress/`: daily logs (`YYYY_MM_DD_progress.md`).

## Troubleshooting
- Missing dependencies? Run `npm install`.
- Failing lint/typecheck? Ensure files follow Prettier/ESLint/TS settings in repo.
- Env errors? Confirm `.env.local` exists and required keys are set.
