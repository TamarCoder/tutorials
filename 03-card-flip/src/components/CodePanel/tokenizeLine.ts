export type Language = 'tsx' | 'scss';
export type TokenKind =
  | 'plain'
  | 'comment'
  | 'string'
  | 'number'
  | 'keyword'
  | 'tag'
  | 'selector'
  | 'property';

export type Token = { text: string; kind: TokenKind };

const SHARED = String.raw`(?<comment>\/\/.*)|(?<string>'[^']*'|"[^"]*")|(?<number>\b\d+(?:\.\d+)?(?:px|s|%)?)`;

const PATTERNS: Record<Language, RegExp> = {
  tsx: new RegExp(
    String.raw`${SHARED}|(?<keyword>\b(?:export|default|function|return)\b)|(?<tag><\/?[A-Za-z]+|(?<!=)\/?>)|(?<property>[\w-]+)(?==)`,
    'g',
  ),
  scss: new RegExp(
    String.raw`${SHARED}|(?<selector>\.[\w-]+|&?::?[\w-]+)|(?<property>[\w-]+)(?=\s*:)`,
    'g',
  ),
};

// A tiny highlighter. It only knows the few shapes used in the video snippets.
export function tokenizeLine(line: string, language: Language): Token[] {
  const tokens: Token[] = [];
  let cursor = 0;

  for (const match of line.matchAll(PATTERNS[language])) {
    const start = match.index ?? 0;
    if (start > cursor) {
      tokens.push({ text: line.slice(cursor, start), kind: 'plain' });
    }
    const kind = Object.entries(match.groups ?? {}).find(
      ([, value]) => value !== undefined,
    )?.[0] as TokenKind;
    tokens.push({ text: match[0], kind });
    cursor = start + match[0].length;
  }

  if (cursor < line.length) {
    tokens.push({ text: line.slice(cursor), kind: 'plain' });
  }
  return tokens;
}
