import type { KeywordItem, PathGroup, RankGroup } from '../types/keyword';

export function groupByRank(items: KeywordItem[]): RankGroup[] {
  return getRanks(items).map((rank) => {
    const keywords = items.filter((item) => item.rank === rank);
    return {
      rank,
      count: keywords.length,
      keywords,
    };
  }).filter((group) => group.count > 0);
}

export function groupByPath(items: KeywordItem[]): PathGroup[] {
  const paths = Array.from(new Set(items.map((item) => item.path))).sort((a, b) =>
    a.localeCompare(b),
  );

  return paths.map((path) => {
    const pathKeywords = items.filter((item) => item.path === path);
    return {
      path,
      count: pathKeywords.length,
      keywords: pathKeywords,
      ranks: getRanks(pathKeywords).map((rank) => {
        const keywords = pathKeywords.filter((item) => item.rank === rank);
        return {
          rank,
          count: keywords.length,
          keywords,
        };
      }).filter((group) => group.count > 0),
    };
  });
}

function getRanks(items: KeywordItem[]) {
  return Array.from(new Set(items.map((item) => item.rank))).sort((a, b) => a - b);
}
