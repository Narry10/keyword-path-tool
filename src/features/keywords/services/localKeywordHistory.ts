import type { ParsedPayload } from '../types/keyword';
import type { UserProjectItem } from '../types/history';
import { detectKeywordLanguage } from '../utils/detectLanguage';

const LOCAL_KEY = 'vibe_tool_local_keywords';
const LOCAL_HISTORY_CHANGED = 'vibe_tool_local_keywords_changed';

type LocalProject = ParsedPayload & {
  id: string;
  projectName: string;
  savedAt: number;
};

export function saveLocalParseHistory(parsed: ParsedPayload, projectName: string) {
  const history = getLocalParseHistory();
  const savedAt = Date.now();
  const newItem = { ...parsed, id: `local:${savedAt}`, projectName, savedAt };
  localStorage.setItem(LOCAL_KEY, JSON.stringify([newItem, ...history].slice(0, 20)));
  notifyLocalHistoryChanged();
}

export function getLocalParseHistory(): LocalProject[] {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (!raw) return [];
    const items = JSON.parse(raw) as Array<Partial<LocalProject>>;

    return items
      .filter((item): item is LocalProject => Boolean(item.projectName && item.savedAt && item.keywords))
      .map(normalizeLocalProject);
  } catch {
    return [];
  }
}

function normalizeLocalProject(item: LocalProject): LocalProject {
  const keywords = item.keywords.map((keywordItem) => {
    if (keywordItem.languageCode && keywordItem.languageName) {
      return keywordItem;
    }

    const language = detectKeywordLanguage(keywordItem.keyword);

    return {
      ...keywordItem,
      languageCode: language.languageCode,
      languageName: language.languageName,
    };
  });

  return {
    ...item,
    id: item.id ?? `local:${item.savedAt}`,
    keywords,
    languages:
      item.languages ??
      Array.from(new Set(keywords.map((keywordItem) => keywordItem.languageCode))).sort((a, b) =>
        a.localeCompare(b),
      ),
  };
}

export function getLocalProjects(): UserProjectItem[] {
  return getLocalParseHistory().map((item) => ({
    id: item.id,
    name: item.projectName,
    projectName: item.projectName,
    path: item.paths[0] ?? 'path unknown',
    pathCount: item.paths.length,
    totalParses: 1,
    keywordCount: item.keywords.length,
    rankCount: item.ranks.length,
    lastSeenAt: new Date(item.savedAt),
    storageMode: 'local',
  }));
}

export function loadLocalProject(projectId: string): ParsedPayload {
  const project = getLocalParseHistory().find((item) => item.id === projectId);

  if (!project) {
    throw new Error('Local project not found.');
  }

  return {
    count: project.count,
    keywords: project.keywords,
    paths: project.paths,
    ranks: project.ranks,
    languages: project.languages,
    ignoredRows: project.ignoredRows,
  };
}

export function deleteLocalProject(projectId: string) {
  const nextHistory = getLocalParseHistory().filter((item) => item.id !== projectId);
  localStorage.setItem(LOCAL_KEY, JSON.stringify(nextHistory));
  notifyLocalHistoryChanged();
}

export function clearLocalParseHistory() {
  localStorage.removeItem(LOCAL_KEY);
  notifyLocalHistoryChanged();
}

export function subscribeLocalProjects(onNext: (items: UserProjectItem[]) => void) {
  const emit = () => onNext(getLocalProjects());

  emit();
  window.addEventListener(LOCAL_HISTORY_CHANGED, emit);
  window.addEventListener('storage', emit);

  return () => {
    window.removeEventListener(LOCAL_HISTORY_CHANGED, emit);
    window.removeEventListener('storage', emit);
  };
}

function notifyLocalHistoryChanged() {
  window.dispatchEvent(new Event(LOCAL_HISTORY_CHANGED));
}
