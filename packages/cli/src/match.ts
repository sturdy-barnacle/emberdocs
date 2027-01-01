import { RE2JS } from 're2js';

/** Quote style is formatting, not meaning, so all three kinds count as the same. */
function sameQuotes(text: string): string {
  return text.replace(/['`]/g, '"');
}

/**
 * RE2 runs in linear time, so no pattern can hang. It has no lookaheads,
 * lookbehinds, or backreferences.
 */
export function compilePattern(pattern: string): RE2JS {
  if (/\(\?(?:[=!]|<[=!])/.test(pattern)) {
    throw new Error('lookaheads and lookbehinds like (?!...) are not supported');
  }
  return RE2JS.compile(sameQuotes(pattern), RE2JS.DOTALL);
}

export function matches(pattern: string, code: string): boolean {
  return compilePattern(pattern).matcher(sameQuotes(code.replace(/\r\n/g, '\n'))).find();
}

const ENTITIES: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
  rsquo: "'", lsquo: "'", ldquo: '"', rdquo: '"', ndash: '-', mdash: '-', hellip: '...', rarr: '→',
};

function decodeEntities(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, code: string) => {
    if (code[0] !== '#') return ENTITIES[code.toLowerCase()] ?? whole;
    const point = /^#x/i.test(code) ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
    return point <= 0x10ffff ? String.fromCodePoint(point) : whole;
  });
}

/** Reduces Markdown or HTML to its words, so formatting changes don't count as new wording. */
export function plainWords(text: string): string {
  const withoutMarkup = text
    .replace(/<\/?[a-z][^<>]*>/gi, '')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1');
  return decodeEntities(withoutMarkup)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

export function articleContains(article: string, statement: string): boolean {
  const words = plainWords(statement);
  return words.length > 0 && ` ${plainWords(article)} `.includes(` ${words} `);
}
