import type { CopyFormat, KeywordItem, PathGroup, RankGroup } from '../features/keywords/types/keyword';

export function formatKeywords(items: KeywordItem[], format: CopyFormat): string {
  if (format === 'comma') {
    return items.map((item) => item.keyword).join(', ');
  }

  if (format === 'tsv') {
    return ['keyword\trank\tpath\tdiff', ...items.map(toTsvRow)].join('\n');
  }

  return items.map((item) => item.keyword).join('\n');
}

export function formatRankGroup(group: RankGroup, format: CopyFormat): string {
  if (format === 'tsv') {
    return formatKeywords(group.keywords, 'tsv');
  }

  return formatKeywords(group.keywords, format);
}

export function formatPathGroup(group: PathGroup, format: CopyFormat): string {
  if (format === 'tsv') {
    return formatKeywords(group.keywords, 'tsv');
  }

  return formatKeywords(group.keywords, format);
}

export function formatGroupedSheetsText(rankGroups: RankGroup[], pathGroups: PathGroup[]): string {
  const rows = [
    'section\tgroup\trank\tkeyword\tpath\tdiff',
    ...rankGroups.flatMap((group) =>
      group.keywords.map(
        (item) =>
          `rank\tRank ${group.rank}\t${item.rank}\t${escapeTsv(item.keyword)}\t${escapeTsv(
            item.path,
          )}\t${item.diff ?? ''}`,
      ),
    ),
    ...pathGroups.flatMap((group) =>
      group.keywords.map(
        (item) =>
          `path\t${escapeTsv(group.path)}\t${item.rank}\t${escapeTsv(item.keyword)}\t${escapeTsv(
            item.path,
          )}\t${item.diff ?? ''}`,
      ),
    ),
  ];

  return rows.join('\n');
}

export async function copyText(text: string): Promise<void> {
  if (!text) {
    throw new Error('Nothing to copy.');
  }

  if (!navigator.clipboard?.writeText) {
    throw new Error('Clipboard is not available in this browser.');
  }

  await navigator.clipboard.writeText(text);
}

function toTsvRow(item: KeywordItem): string {
  return `${escapeTsv(item.keyword)}\t${item.rank}\t${escapeTsv(item.path)}\t${item.diff ?? ''}`;
}

function escapeTsv(value: string): string {
  return value.replace(/\t/g, ' ').replace(/\n/g, ' ');
}
