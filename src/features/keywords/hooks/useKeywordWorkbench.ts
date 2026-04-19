import { useMemo, useState } from 'react';
import { App } from 'antd';
import { ALL_PATHS, DEFAULT_RANK_FROM, DEFAULT_RANK_TO } from '../../../constants/keyword';
import { copyText, formatGroupedSheetsText, formatKeywords, formatPathGroup, formatRankGroup } from '../../../lib/clipboard';
import { parseKeywordPayload } from '../../../lib/parser';
import { samplePayloadText } from '../../../mock/samplePayload';
import { useAuth } from '../../../app/providers/authContext';
import { filterKeywords } from '../utils/filterKeywords';
import { groupByPath, groupByRank } from '../utils/groupKeywords';
import { saveParseSnapshot, trackCopyEvent } from '../services/keywordEvents';
import type { CopyFormat, FilterState, KeywordItem, ParsedPayload, PathGroup, RankGroup } from '../types/keyword';

const defaultFilters: FilterState = {
  path: ALL_PATHS,
  rankFrom: DEFAULT_RANK_FROM,
  rankTo: DEFAULT_RANK_TO,
  search: '',
  rankOneToTenOnly: true,
  diffFrom: null,
  diffTo: null,
};

export function useKeywordWorkbench() {
  const { message } = App.useApp();
  const { user } = useAuth();
  const [rawInput, setRawInput] = useState('');
  const [parsed, setParsed] = useState<ParsedPayload | null>(null);
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  const filteredKeywords = useMemo(
    () => filterKeywords(parsed?.keywords ?? [], filters),
    [filters, parsed?.keywords],
  );

  const rankGroups = useMemo(() => groupByRank(filteredKeywords), [filteredKeywords]);
  const pathGroups = useMemo(() => groupByPath(filteredKeywords), [filteredKeywords]);

  const parseInput = () => {
    const result = parseKeywordPayload(rawInput);

    if (!result.ok) {
      message.error(result.error);
      return;
    }

    setParsed(result.data);
    setFilters((current) => ({
      ...current,
      path: ALL_PATHS,
      rankFrom: DEFAULT_RANK_FROM,
      rankTo: DEFAULT_RANK_TO,
      search: '',
      rankOneToTenOnly: true,
    }));
    saveParseSnapshot(user, rawInput);
    message.success(
      `Parsed ${result.data.keywords.length} valid keywords${
        result.data.ignoredRows ? `, ignored ${result.data.ignoredRows} invalid rows` : ''
      }.`,
    );
  };

  const clearInput = () => {
    setRawInput('');
    setParsed(null);
    setFilters(defaultFilters);
  };

  const loadSample = () => {
    setRawInput(samplePayloadText);
  };

  const copyInput = async () => {
    await runCopy('copy_input', rawInput, 1, 'raw');
  };

  const copyKeyword = async (item: KeywordItem) => {
    await runCopy('copy_keyword', item.keyword, 1, 'single');
  };

  const copyFiltered = async (format: CopyFormat) => {
    await runCopy('copy_filtered', formatKeywords(filteredKeywords, format), filteredKeywords.length, format);
  };

  const copyRank = async (group: RankGroup, format: CopyFormat) => {
    await runCopy(`copy_rank_${group.rank}`, formatRankGroup(group, format), group.count, format);
  };

  const copyPath = async (group: PathGroup, format: CopyFormat) => {
    await runCopy(`copy_path_${group.path}`, formatPathGroup(group, format), group.count, format);
  };

  const copyGroupedSheets = async () => {
    await runCopy(
      'copy_grouped_sheets',
      formatGroupedSheetsText(rankGroups, pathGroups),
      filteredKeywords.length,
      'tsv',
    );
  };

  const runCopy = async (action: string, text: string, itemCount: number, format: string) => {
    try {
      await copyText(text);
      trackCopyEvent({ action, itemCount, format, user });
      message.success('Copied to clipboard.');
    } catch (error) {
      message.error(error instanceof Error ? error.message : 'Copy failed.');
    }
  };

  return {
    rawInput,
    setRawInput,
    parsed,
    filters,
    setFilters,
    filteredKeywords,
    rankGroups,
    pathGroups,
    parseInput,
    clearInput,
    loadSample,
    copyInput,
    copyKeyword,
    copyFiltered,
    copyRank,
    copyPath,
    copyGroupedSheets,
  };
}
