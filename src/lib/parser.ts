import { UNKNOWN_PATH } from '../constants/keyword';
import type { KeywordItem, ParseResult } from '../features/keywords/types/keyword';
import { detectKeywordLanguage } from '../features/keywords/utils/detectLanguage';

type RawKeywordRow = Record<string, unknown>;

const pathFallbackFields = ['path', 'pathName', 'group', 'category', 'cluster'] as const;

function asRecord(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function parseNumber(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }

  return null;
}

function normalizeKeyword(value: unknown): string | null {
  if (typeof value !== 'string') {
    return null;
  }

  const keyword = value.trim().replace(/\s+/g, ' ');
  return keyword.length > 0 ? keyword : null;
}

function normalizePath(row: RawKeywordRow): string {
  for (const field of pathFallbackFields) {
    const value = row[field];
    if (typeof value === 'string' && value.trim()) {
      return value.trim();
    }
  }

  return UNKNOWN_PATH;
}

function normalizeKeywordRow(row: unknown, sourceIndex: number): KeywordItem | null {
  const record = asRecord(row);
  if (!record) {
    return null;
  }

  const keyword = normalizeKeyword(record.keyword);
  const rank = parseNumber(record.rank);

  if (!keyword || rank === null) {
    return null;
  }

  const language = detectKeywordLanguage(keyword);

  return {
    id: `${sourceIndex}-${keyword}-${rank}`,
    keyword,
    rank,
    path: normalizePath(record),
    languageCode: language.languageCode,
    languageName: language.languageName,
    diff: parseNumber(record.diff),
    score: parseNumber(record.score),
    hot: parseNumber(record.hot),
    sourceIndex,
  };
}

function extractRows(payload: unknown): { rows: unknown[]; count: number | null } | null {
  const root = asRecord(payload);
  const data = asRecord(root?.data);
  const rows = data?.data;

  if (!Array.isArray(rows)) {
    return null;
  }

  return {
    rows,
    count: parseNumber(data?.count),
  };
}

export function parseKeywordPayload(rawInput: string): ParseResult {
  const trimmedInput = rawInput.trim();

  if (!trimmedInput) {
    return { ok: false, error: 'Paste a JSON response before parsing.' };
  }

  let payload: unknown;

  try {
    payload = JSON.parse(trimmedInput);
  } catch {
    return { ok: false, error: 'Invalid JSON. Check quotes, commas, and trailing brackets.' };
  }

  const extracted = extractRows(payload);

  if (!extracted) {
    return {
      ok: false,
      error: 'Payload shape is not supported. Expected an array at data.data.',
    };
  }

  const keywords = extracted.rows
    .map((row, index) => normalizeKeywordRow(row, index))
    .filter((row): row is KeywordItem => Boolean(row));

  if (keywords.length === 0) {
    return {
      ok: false,
      error: 'No valid keyword rows found. Rows need a non-empty keyword and numeric rank.',
    };
  }

  const paths = Array.from(new Set(keywords.map((item) => item.path))).sort((a, b) =>
    a.localeCompare(b),
  );
  const ranks = Array.from(new Set(keywords.map((item) => item.rank))).sort((a, b) => a - b);
  const languages = Array.from(new Set(keywords.map((item) => item.languageCode))).sort((a, b) =>
    a.localeCompare(b),
  );

  return {
    ok: true,
    data: {
      count: extracted.count,
      keywords,
      paths,
      ranks,
      languages,
      ignoredRows: extracted.rows.length - keywords.length,
    },
  };
}
