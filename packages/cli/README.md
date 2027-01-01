# EmberDocs command line tool

Checks the facts in your help articles against your code, so you find out when an article may be wrong.

It isn't on npm yet. To try it from this repo:

```bash
npm install
npm run build:cli
node packages/cli/dist/cli.js check path/to/your/repo
```

## Write a check

Add facts to `.emberdocs/checks.yml` in your repo:

```yaml
- id: post-spacing
  article: help/scheduling.md
  statement: Posts are at least 4 hours apart
  file: lib/schedule.ts
  match: 'MIN_HOURS_APART = 4\b'
```

| Field | What it is |
|-------|------------|
| `id` | A unique name for the check |
| `article` | The Markdown or HTML article |
| `statement` | The sentence or phrase, as it appears in the article |
| `file` | The code file that proves it |
| `match` | A pattern that matches only while the statement is true |
| `absent` | Optional. Set to `true` to pass only when the pattern isn't found |

Patterns use [RE2 syntax](https://github.com/google/re2/wiki/Syntax), which has no lookaheads. `.` also matches line breaks, and all quote styles count as the same.

## Results

| Result | Meaning |
|--------|---------|
| Passed | The code still supports the statement |
| May be wrong | The pattern no longer gives the expected result |
| Can't verify | The code file was moved or deleted |
| Out of date | The statement is no longer in the article |

"May be wrong" isn't proof. Renaming code can set off a check while the article is still right.

## Options

- `--strict` exits with code 1 if any check doesn't pass. Without it, problems are only reported
- `--json` prints the results as JSON

A setup problem, such as a broken checks file, exits with code 2.

## Privacy

Checks run on your computer. They don't use AI or the network, run your code, or read files outside your repo.
