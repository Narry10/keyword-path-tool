import type { RankPreset } from '../../../constants/keyword';

export type CopyFormat = 'comma' | 'lines' | 'tsv';

export type KeywordItem = {
  id: string;
  keyword: string;
  rank: number;
  path: string;
  languageCode: string;
  languageName: string;
  diff: number | null;
  score?: number | null;
  hot?: number | null;
  sourceIndex: number;
};

export type ParsedPayload = {
  count: number | null;
  keywords: KeywordItem[];
  paths: string[];
  ranks: number[];
  languages: string[];
  ignoredRows: number;
};

export type FilterState = {
  path: string;
  language: string;
  rankFrom: number;
  rankTo: number;
  search: string;
  rankPreset: RankPreset;
  diffFrom?: number | null;
  diffTo?: number | null;
};

export type RankGroup = {
  rank: number;
  count: number;
  keywords: KeywordItem[];
};

export type PathRankGroup = {
  rank: number;
  count: number;
  keywords: KeywordItem[];
};

export type PathGroup = {
  path: string;
  count: number;
  keywords: KeywordItem[];
  ranks: PathRankGroup[];
};

export type ParseResult =
  | { ok: true; data: ParsedPayload }
  | { ok: false; error: string };
