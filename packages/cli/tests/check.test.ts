import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { dirname, join } from 'path';
import { parseChecks } from '../src/load-checks';
import { main } from '../src/main';
import { articleContains, matches } from '../src/match';
import { runChecks } from '../src/run-checks';
import type { CheckStatus, FactCheck } from '../src/types';

const base: FactCheck = {
  id: 'spacing',
  article: 'help/flow.md',
  statement: 'Posts are at least 4 hours apart',
  file: 'lib/flow.ts',
  match: 'MIN_HOURS = 4\\b',
  absent: false,
};

let root: string;

function write(path: string, text: string): void {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), text);
}

function statusOf(change: Partial<FactCheck> = {}): CheckStatus {
  return runChecks(root, [{ ...base, ...change }])[0].status;
}

function run(...args: string[]): { code: number; out: string; err: string } {
  let out = '';
  let err = '';
  const code = main(args, { log: (t) => (out += t), error: (t) => (err += t) });
  return { code, out, err };
}

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'emberdocs-check-'));
  write('help/flow.md', '# Flow\n\n- Posts are **at least 4 hours** apart.\n');
  write('lib/flow.ts', "export const MIN_HOURS = 4;\nconst label = 'Add feed';\n");
});

afterEach(() => rmSync(root, { recursive: true, force: true }));

describe('runChecks', () => {
  it('passes while the code supports the statement', () => {
    expect(statusOf()).toBe('pass');
  });

  it('fails when the value changes', () => {
    write('lib/flow.ts', 'export const MIN_HOURS = 40;');
    expect(statusOf()).toBe('fail');
  });

  it("can't verify a deleted file, even for an absent check", () => {
    expect(statusOf({ file: 'lib/gone.ts' })).toBe('cant-verify');
    expect(statusOf({ file: 'lib/gone.ts', absent: true })).toBe('cant-verify');
  });

  it('is out of date when the statement or article is gone', () => {
    expect(statusOf({ statement: 'Posts are at least 3 hours apart' })).toBe('out-of-date');
    expect(statusOf({ article: 'help/gone.md' })).toBe('out-of-date');
  });

  it('supports facts about something missing', () => {
    expect(statusOf({ match: 'GoogleProvider', absent: true })).toBe('pass');
    expect(statusOf({ match: 'Add feed', absent: true })).toBe('fail');
  });

  it('refuses to read outside the repo', () => {
    const outside = mkdtempSync(join(tmpdir(), 'emberdocs-outside-'));
    writeFileSync(join(outside, 'secret.ts'), 'MIN_HOURS = 4');
    symlinkSync(join(outside, 'secret.ts'), join(root, 'lib/link.ts'));
    try {
      expect(() => statusOf({ file: '../secret.ts' })).toThrow('outside the repo');
      expect(() => statusOf({ file: join(outside, 'secret.ts') })).toThrow('outside the repo');
      expect(() => statusOf({ file: 'lib/link.ts' })).toThrow('outside the repo');
    } finally {
      rmSync(outside, { recursive: true, force: true });
    }
  });
});

describe('matching', () => {
  it('treats all quote styles as the same', () => {
    for (const quote of ["'", '"', '`']) {
      expect(matches("label = 'Add feed'", `label = ${quote}Add feed${quote}`)).toBe(true);
    }
  });

  it('matches across lines, including Windows line endings', () => {
    expect(matches('free: \\{.*?\\n  limit: 3\\b', 'free: {\r\n  a: 1,\r\n  limit: 3,\r\n}')).toBe(true);
  });

  it('does not hang on a pattern that traps other engines', () => {
    const start = Date.now();
    expect(matches('(a+)+$', `${'a'.repeat(5000)}!`)).toBe(false);
    expect(Date.now() - start).toBeLessThan(2000);
  });

  it('finds statements through Markdown, HTML, and entities', () => {
    expect(articleContains('Click [**Add** feed](/x) now', 'Click "Add feed"')).toBe(true);
    expect(articleContains('<li>You&rsquo;ll see <b>3</b>\n posts</li>', "You'll see 3 posts")).toBe(true);
  });

  it('does not match part of a word or number', () => {
    expect(articleContains('Up to 30 posts', 'Up to 3')).toBe(false);
  });
});

describe('parseChecks', () => {
  const entry = '- id: a\n  article: a.md\n  statement: Hi\n  file: a.ts\n';

  it('reads a valid file', () => {
    expect(parseChecks(`${entry}  match: 'x = 4\\b'\n`)[0]).toMatchObject({ match: 'x = 4\\b', absent: false });
    expect(parseChecks('')).toEqual([]);
  });

  it.each([
    ['missing fields', entry, 'needs text for "match"'],
    ['unknown fields', `${entry}  match: x\n  absnet: true\n`, 'unknown field "absnet"'],
    ['repeated ids', `${entry}  match: x\n${entry}  match: y\n`, 'already taken'],
    ['lookaheads', `${entry}  match: '(?!x)'\n`, 'not supported'],
    ['broken patterns', `${entry}  match: '(x'\n`, "can't be used"],
    ['non-lists', 'id: a', 'must be a list'],
    ['bad YAML', '- id: [', "isn't valid YAML"],
  ])('explains %s', (_name, source, message) => {
    expect(() => parseChecks(source)).toThrow(message);
  });
});

describe('main', () => {
  const yml = (value: number): string =>
    `- id: spacing\n  article: help/flow.md\n  statement: Posts are at least 4 hours apart\n  file: lib/flow.ts\n  match: 'MIN_HOURS = ${value}\\b'\n`;

  it('warns by default and fails only in strict mode', () => {
    write('.emberdocs/checks.yml', yml(5));
    const result = run('check', root);
    expect(result.code).toBe(0);
    expect(result.out).toContain('May be wrong (1)');
    expect(run('check', root, '--strict').code).toBe(1);
  });

  it('exits cleanly in strict mode when everything passes', () => {
    write('.emberdocs/checks.yml', yml(4));
    expect(run('check', root, '--strict')).toMatchObject({ code: 0, out: '1 of 1 check passed.' });
  });

  it('prints JSON', () => {
    write('.emberdocs/checks.yml', yml(4));
    expect(JSON.parse(run('check', root, '--json').out)).toMatchObject([{ id: 'spacing', status: 'pass' }]);
  });

  it('explains setup problems with exit code 2', () => {
    expect(run('check', root)).toMatchObject({ code: 2, err: expect.stringContaining('No .emberdocs/checks.yml') });
    expect(run('chekc').code).toBe(2);
    expect(run('check', '--nope').code).toBe(2);
    expect(run('--help').code).toBe(0);
  });
});
