import { existsSync, readFileSync } from 'fs';
import { join } from 'path';
import yaml from 'js-yaml';
import { ConfigError, type FactCheck } from './types';
import { compilePattern } from './match';

export const CHECKS_FILE = '.emberdocs/checks.yml';

const TEXT_FIELDS = ['id', 'article', 'statement', 'file', 'match'] as const;
const KNOWN_FIELDS: readonly string[] = [...TEXT_FIELDS, 'absent'];

export function parseChecks(source: string): FactCheck[] {
  let data: unknown;
  try {
    data = yaml.load(source, { schema: yaml.JSON_SCHEMA });
  } catch (error) {
    throw new ConfigError(`${CHECKS_FILE} isn't valid YAML: ${(error as Error).message}`);
  }
  if (data === null || data === undefined) return [];
  if (!Array.isArray(data)) throw new ConfigError(`${CHECKS_FILE} must be a list of checks`);

  const problems: string[] = [];
  const seen = new Set<string>();
  const checks: FactCheck[] = [];

  data.forEach((item: unknown, index) => {
    if (typeof item !== 'object' || item === null || Array.isArray(item)) {
      problems.push(`Check ${index + 1} must have fields such as id and article`);
      return;
    }
    const entry = item as Record<string, unknown>;
    const name = typeof entry.id === 'string' && entry.id ? `"${entry.id}"` : `${index + 1}`;
    const before = problems.length;

    for (const field of TEXT_FIELDS) {
      const value = entry[field];
      if (typeof value !== 'string' || !value.trim()) {
        problems.push(`Check ${name} needs text for "${field}"`);
      }
    }
    for (const field of Object.keys(entry)) {
      if (!KNOWN_FIELDS.includes(field)) problems.push(`Check ${name} has an unknown field "${field}"`);
    }
    if (entry.absent !== undefined && typeof entry.absent !== 'boolean') {
      problems.push(`Check ${name}: "absent" must be true or false`);
    }
    if (problems.length > before) return;

    const check = { ...entry, absent: entry.absent === true } as unknown as FactCheck;
    if (seen.has(check.id)) problems.push(`Check ${name} uses an id that is already taken`);
    seen.add(check.id);
    try {
      compilePattern(check.match);
    } catch (error) {
      problems.push(`Check ${name} has a pattern that can't be used: ${(error as Error).message}`);
    }
    checks.push(check);
  });

  if (problems.length > 0) {
    throw new ConfigError(`${CHECKS_FILE} needs fixing:\n${problems.map((p) => `  - ${p}`).join('\n')}`);
  }
  return checks;
}

export function loadChecks(root: string): FactCheck[] {
  const path = join(root, CHECKS_FILE);
  if (!existsSync(path)) throw new ConfigError(`No ${CHECKS_FILE} found in ${root}`);
  return parseChecks(readFileSync(path, 'utf-8'));
}
