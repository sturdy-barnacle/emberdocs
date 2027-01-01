import { resolve } from 'path';
import { parseArgs } from 'util';
import { loadChecks } from './load-checks';
import { formatReport } from './report';
import { runChecks } from './run-checks';
import { ConfigError } from './types';

export const HELP = `EmberDocs checks the facts in your help articles against your code.

Usage
  emberdocs check [folder]   Run the checks in .emberdocs/checks.yml

Options
  --strict   Exit with an error if any check doesn't pass
  --json     Print the results as JSON
  --help     Show this message

Checks run on your computer. They don't use AI or the network.`;

export interface Output {
  log: (text: string) => void;
  error: (text: string) => void;
}

/** Returns the exit code: 0 for done, 1 for checks that didn't pass in strict mode, 2 for a setup problem. */
export function main(args: string[], output: Output): number {
  try {
    const { values, positionals } = parseArgs({
      args,
      allowPositionals: true,
      options: {
        strict: { type: 'boolean' },
        json: { type: 'boolean' },
        help: { type: 'boolean', short: 'h' },
      },
    });
    const [command, folder = '.', ...extra] = positionals;
    if (values.help || command === undefined) {
      output.log(HELP);
      return 0;
    }
    if (command !== 'check' || extra.length > 0) {
      output.error(`Unknown command: ${positionals.join(' ')}\n\n${HELP}`);
      return 2;
    }

    const root = resolve(folder);
    const results = runChecks(root, loadChecks(root));
    output.log(
      values.json
        ? JSON.stringify(results.map(({ check, status, detail }) => ({ ...check, status, detail })), null, 2)
        : formatReport(results)
    );
    return values.strict && results.some((result) => result.status !== 'pass') ? 1 : 0;
  } catch (error) {
    const expected =
      error instanceof ConfigError || String((error as { code?: unknown }).code).startsWith('ERR_PARSE_ARGS');
    if (!expected) throw error;
    output.error((error as Error).message);
    return 2;
  }
}
