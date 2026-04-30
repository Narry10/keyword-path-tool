import { ALL_LANGUAGES, ALL_PATHS } from '../../../constants/keyword';
import type { FilterState, KeywordItem } from '../types/keyword';

export function filterKeywords(items: KeywordItem[], filters: FilterState): KeywordItem[] {
  const query = filters.search.trim().toLowerCase();

  return items.filter((item) => {
    if (filters.path !== ALL_PATHS && item.path !== filters.path) {
      return false;
    }

    if (filters.language !== ALL_LANGUAGES && item.languageCode !== filters.language) {
      return false;
    }

    if (item.rank < filters.rankFrom || item.rank > filters.rankTo) {
      return false;
    }

    if (filters.diffFrom !== null && filters.diffFrom !== undefined) {
      if (item.diff === null || item.diff < filters.diffFrom) {
        return false;
      }
    }

    if (filters.diffTo !== null && filters.diffTo !== undefined) {
      if (item.diff === null || item.diff > filters.diffTo) {
        return false;
      }
    }

    if (query && !item.keyword.toLowerCase().includes(query)) {
      return false;
    }

    return true;
  });
}
