import type { CheckResult, CheckStatus } from './types';

const SECTIONS: { status: CheckStatus; title: string; advice: string }[] = [
  {
    status: 'fail',
    title: 'May be wrong',
    advice: 'Compare the article with the code. If only the code was reorganized, update the check.',
  },
  {
    status: 'cant-verify',
    title: "Can't verify",
    advice: 'Point the check at the file that has this code now.',
  },
  {
    status: 'out-of-date',
    title: 'Check is out of date',
    advice: 'Update the check to match the article, or remove it.',
  },
];

export function formatReport(results: CheckResult[]): string {
  if (results.length === 0) return 'No checks to run yet.';
  const lines: string[] = [];

  for (const { status, title, advice } of SECTIONS) {
    const group = results.filter((result) => result.status === status);
    if (group.length === 0) continue;
    lines.push(`${title} (${group.length})`);
    for (const { check, detail } of group) {
      lines.push(`  ${check.article}: "${check.statement}"`, `    ${detail} [${check.id}]`);
    }
    lines.push(`  ${advice}`, '');
  }

  const passed = results.filter((result) => result.status === 'pass').length;
  lines.push(`${passed} of ${results.length} ${results.length === 1 ? 'check' : 'checks'} passed.`);
  return lines.join('\n');
}
