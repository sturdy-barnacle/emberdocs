/** One fact from a help article, tied to the code that proves it. */
export interface FactCheck {
  id: string;
  article: string;
  statement: string;
  file: string;
  match: string;
  /** When true, the check passes only if the pattern is not found. */
  absent: boolean;
}

export type CheckStatus = 'pass' | 'fail' | 'cant-verify' | 'out-of-date';

export interface CheckResult {
  check: FactCheck;
  status: CheckStatus;
  detail: string;
}

/** A problem with the setup or the checks file, as opposed to a failing check. */
export class ConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ConfigError';
  }
}
