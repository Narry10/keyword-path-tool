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

export function formatAdGroupPrompt(items: KeywordItem[]): string {
  const rankLines = [
    { label: 'rank1-10', from: 1, to: 10 },
    { label: 'rank11-50', from: 11, to: 50 },
    { label: 'rank51-100', from: 51, to: 100 },
    { label: 'rank101-200', from: 101, to: 200 },
  ]
    .map((group) => {
      const keywords = items
        .filter((item) => item.rank >= group.from && item.rank <= group.to)
        .sort((a, b) => a.rank - b.rank || a.keyword.localeCompare(b.keyword))
        .map((item) => item.keyword);

      return `${group.label}:\n${keywords.join(',')}`;
    })
    .join('\n\n');

  return [
    'Bạn là một chuyên gia UA marketing.',
    'Hãy giúp tôi build keyword list dưới đây thành các Ad_group có insight rõ ràng, cùng intent, dễ chạy ads và dễ scale.',
    'Yêu cầu:',
    '- Gom keyword thành các Ad_group theo intent/search behavior.',
    '- Đặt tên Ad_group ngắn, rõ nghĩa, dùng được trực tiếp trong campaign.',
    '- Ưu tiên keyword rank cao hơn khi chọn core theme.',
    '- Loại keyword trùng ý hoặc quá rộng nếu làm nhiễu nhóm.',
    '- Output dạng bảng: Ad_group | Intent | Keywords | Note.',
    '- Dùng toàn bộ keyword rank 1-200 bên dưới, label theo từng cụm rank chỉ để ưu tiên độ mạnh keyword.',
    '',
    'Keyword input 1-200:',
    rankLines,
  ].join('\n');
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
