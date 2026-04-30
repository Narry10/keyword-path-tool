export const ALL_PATHS = '__all_paths__';
export const ALL_LANGUAGES = '__all_languages__';
export const UNKNOWN_PATH = 'path unknown';
export const UNKNOWN_LANGUAGE_CODE = 'und';
export const UNKNOWN_LANGUAGE_NAME = 'Unknown';
export const DEFAULT_LANGUAGE = 'eng';
export const DEFAULT_RANK_FROM = 1;
export const DEFAULT_RANK_TO = Number.MAX_SAFE_INTEGER;
export const RANK_PRESETS = [
  { label: 'All', value: 'all', rankFrom: 1, rankTo: Number.MAX_SAFE_INTEGER },
  { label: '1-10', value: 'rank1to10', rankFrom: 1, rankTo: 10 },
  { label: '11-50', value: 'rank11to50', rankFrom: 11, rankTo: 50 },
  { label: '51-100', value: 'rank51to100', rankFrom: 51, rankTo: 100 },
  { label: '101-200', value: 'rank101to200', rankFrom: 101, rankTo: 200 },
  { label: '200+', value: 'rank200plus', rankFrom: 201, rankTo: Number.MAX_SAFE_INTEGER },
] as const;
export type RankPreset = (typeof RANK_PRESETS)[number]['value'];

export type SaveOption = 'local' | 'firebase' | 'none';
export const SAVE_OPTIONS = [
  { label: 'LocalStorage', value: 'local' },
  { label: 'Firebase', value: 'firebase' },
  { label: 'Không lưu', value: 'none' },
];
