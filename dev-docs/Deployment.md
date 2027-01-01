# EmberDocs Deployment Guide

Goal: deploy EmberDocs with predictable, repeatable steps.

## Build Before Deploy
```bash
npm run build
```
- This creates an optimized production build
- Resolve any build errors before deploying

## Environment Configuration
- Copy `.env.example` to `.env.local` for local runs and to your platform’s env settings for deploys.
- Gate optional services (analytics, semantic search, database) behind env flags; defaults should be safe/off.
- Never commit secrets; store them in your deployment platform’s secret manager.

## Hosting Targets
- Vercel/Netlify: set `NODE_VERSION=18+`, install with `npm install`, build with `npm run build`.
- Static export (when supported): run `npm run build` and serve `.next` output via your preferred host.
- Self-host: build once, then `npm run start` behind a reverse proxy (TLS, caching as needed).

## Versioning & Releases
- Tag releases with `vX.Y.Z` to align with git-native versioning (when implemented)
- Use semantic versioning: `v1.0.0`, `v1.1.0`, `v2.0.0`, etc.

## Post-Deploy Checks
- Test navigation and search functionality
- Verify all pages load correctly
- Check that environment variables are set correctly on your hosting platform
- Test on mobile devices to ensure responsive design works
