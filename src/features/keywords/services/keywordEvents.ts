import type { UserProfile } from '../../../types/user';
import { trackEvent } from '../../../lib/analytics';
import type { FilterState, ParsedPayload } from '../types/keyword';

export type CopyEventPayload = {
  action: string;
  itemCount: number;
  format: string;
  user: UserProfile | null;
};

export function trackCopyEvent(payload: CopyEventPayload) {
  trackEvent('keyword_copy', {
    action: payload.action,
    item_count: payload.itemCount,
    format: payload.format,
    signed_in: Boolean(payload.user),
  });
}

export function trackParseSuccess(user: UserProfile | null, parsed: ParsedPayload) {
  trackEvent('keyword_parse_success', {
    signed_in: Boolean(user),
    keyword_count: parsed.keywords.length,
    path_count: parsed.paths.length,
    rank_count: parsed.ranks.length,
    ignored_rows: parsed.ignoredRows,
    payload_count: parsed.count ?? 0,
  });
}

export function trackParseFailure(user: UserProfile | null, error: string) {
  trackEvent('keyword_parse_failed', {
    signed_in: Boolean(user),
    error_message: error.slice(0, 100),
  });
}

export function trackFilterChange(filters: FilterState, filteredCount: number) {
  trackEvent('keyword_filter_changed', {
    path_selected: filters.path,
    rank_from: filters.rankFrom,
    rank_to: filters.rankTo,
    has_search: Boolean(filters.search.trim()),
    rank_one_to_ten_only: filters.rankOneToTenOnly,
    filtered_count: filteredCount,
  });
}

export function trackProjectLoaded(projectId: string, keywordCount: number) {
  trackEvent('keyword_project_loaded', {
    project_id: projectId,
    keyword_count: keywordCount,
  });
}

export function trackProjectDeleted(projectId: string) {
  trackEvent('keyword_project_deleted', {
    project_id: projectId,
  });
}
