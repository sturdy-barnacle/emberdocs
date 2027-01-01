# Progress: 2027-01-01, check command

## Summary
- ✅ Added `emberdocs check` in `packages/cli`, with 23 tests

## Work done
- Made the repo an npm workspace, and renamed the private site package to `emberdocs-site` so the tool can use `emberdocs`
- Ran 120 agent-written checks from a real product through the tool. All gave the expected result, in under 0.1 seconds per set of up to 55

## Blockers
- Publishing to npm needs the project owner's account

## Next steps
- Build `emberdocs scan`
- Add a GitHub Action that comments on pull requests
