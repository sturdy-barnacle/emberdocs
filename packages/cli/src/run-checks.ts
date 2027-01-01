import { readFileSync, realpathSync, statSync } from 'fs';
import { isAbsolute, relative, resolve, sep } from 'path';
import { articleContains, matches } from './match';
import { ConfigError, type CheckResult, type FactCheck } from './types';

function isInside(root: string, path: string): boolean {
  const rel = relative(root, path);
  return rel !== '' && rel !== '..' && !rel.startsWith(`..${sep}`) && !isAbsolute(rel);
}

/** Reads a file in the repo. Returns null if it doesn't exist, and refuses paths that lead outside. */
function readInside(root: string, path: string): string | null {
  const outside = new ConfigError(`"${path}" is outside the repo, so it can't be checked`);
  const full = resolve(root, path);
  if (isAbsolute(path) || !isInside(root, full)) throw outside;

  let real: string;
  try {
    real = realpathSync(full);
  } catch {
    return null;
  }
  // A link inside the repo can still point somewhere else
  if (!isInside(root, real)) throw outside;
  return statSync(real).isFile() ? readFileSync(real, 'utf-8') : null;
}

export function runChecks(root: string, checks: FactCheck[]): CheckResult[] {
  const realRoot = realpathSync(root);
  const cache = new Map<string, string | null>();
  const read = (path: string): string | null => {
    if (!cache.has(path)) cache.set(path, readInside(realRoot, path));
    return cache.get(path) ?? null;
  };

  return checks.map((check): CheckResult => {
    const article = read(check.article);
    const code = read(check.file);
    if (article === null) {
      return { check, status: 'out-of-date', detail: `${check.article} no longer exists` };
    }
    if (!articleContains(article, check.statement)) {
      return { check, status: 'out-of-date', detail: `The statement is no longer in ${check.article}` };
    }
    if (code === null) {
      return { check, status: 'cant-verify', detail: `${check.file} was moved or deleted` };
    }
    if (matches(check.match, code) !== check.absent) {
      return { check, status: 'pass', detail: `${check.file} still supports this` };
    }
    return {
      check,
      status: 'fail',
      detail: check.absent
        ? `${check.file} now contains something this check expects to be missing`
        : `${check.file} no longer matches this check`,
    };
  });
}
