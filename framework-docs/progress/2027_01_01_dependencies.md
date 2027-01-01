# Progress: 2027-01-01, dependencies, site claims, and license

## Summary
- ✅ Cleared all known advisories in production dependencies
- ✅ Stopped loading fonts from Google
- ✅ Corrected the privacy claims
- ✅ Switched the core framework to the MIT License (ADL-014)

## Work done
- Upgraded Next.js from 16.1.1 to 16.5.3
- Turned off `prefetchInlining`, which made sidebar link prefetches return 404 on the docs route
- Served Inter and JetBrains Mono through `next/font`
- Timed FlexSearch with the search palette's settings on 1,000 generated pages in Node. Queries took under 1ms, so the "<50ms" claim stays

## Blockers
- None

## Next steps
- 11 advisories remain in development tools (7 moderate, 4 high). The `minimatch` fix needs BlueOak-1.0.0 added to the license allowlist. The `parse5` one comes from Jest's browser environment
- Retest `prefetchInlining` on the next Next.js release
