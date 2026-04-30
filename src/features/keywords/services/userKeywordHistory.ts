import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  writeBatch,
} from 'firebase/firestore';
import { db } from '../../../lib/firebase';
import type { UserProfile } from '../../../types/user';
import type { ParsedPayload } from '../types/keyword';
import type { UserProjectItem } from '../types/history';
import { detectKeywordLanguage } from '../utils/detectLanguage';

const BATCH_WRITE_LIMIT = 450;

export function subscribeUserProjects(
  user: UserProfile | null,
  onNext: (items: UserProjectItem[]) => void,
  onError?: (error: Error) => void,
) {
  if (!user) {
    onNext([]);
    return () => undefined;
  }

  const projectsQuery = query(
    collection(db, 'users', user.uid, 'projects'),
    orderBy('lastSeenAt', 'desc'),
    limit(24),
  );

  return onSnapshot(
    projectsQuery,
    (snapshot) => {
      onNext(
        snapshot.docs.map((projectDoc) => {
          const data = projectDoc.data();
          return {
            id: projectDoc.id,
            name: String(data.name ?? data.path ?? 'Untitled project'),
            projectName: String(data.projectName ?? data.name ?? 'Untitled project'),
            path: String(data.path ?? ''),
            pathCount: Number(data.pathCount ?? 1),
            totalParses: Number(data.totalParses ?? 1),
            keywordCount: Number(data.keywordCount ?? 0),
            rankCount: Number(data.rankCount ?? 0),
            lastSeenAt: data.lastSeenAt?.toDate?.() ?? null,
          };
        }),
      );
    },
    (error) => {
      onError?.(error);
      onNext([]);
    },
  );
}

export async function saveUserParseHistory(
  user: UserProfile | null,
  parsed: ParsedPayload,
  projectName: string,
) {
  if (!user) {
    return;
  }

  const projectRef = await saveProject(user, projectName, parsed);

  await addDoc(collection(db, 'users', user.uid, 'parseSnapshots'), {
    createdAt: serverTimestamp(),
    keywordCount: parsed.keywords.length,
    pathCount: parsed.paths.length,
    rankCount: parsed.ranks.length,
    ignoredRows: parsed.ignoredRows,
    payloadCount: parsed.count,
    projectId: projectRef.id,
    projectName,
  });
}

export async function loadUserProject(
  user: UserProfile | null,
  project: UserProjectItem,
): Promise<ParsedPayload> {
  if (!user) {
    throw new Error('Login required to load project history.');
  }

  const keywordsQuery = query(
    collection(db, 'users', user.uid, 'projects', project.id, 'keywords'),
    orderBy('sourceIndex', 'asc'),
    limit(Math.max(project.keywordCount, 1)),
  );
  const snapshot = await getDocs(keywordsQuery);
  const keywords = snapshot.docs.map((keywordDoc) => {
    const data = keywordDoc.data();
    const keyword = String(data.keyword ?? '');
    const language = data.languageCode
      ? {
          languageCode: String(data.languageCode),
          languageName: String(data.languageName ?? data.languageCode),
        }
      : detectKeywordLanguage(keyword);

    return {
      id: keywordDoc.id,
      keyword,
      rank: Number(data.rank ?? 0),
      path: String(data.path ?? project.path),
      languageCode: language.languageCode,
      languageName: language.languageName,
      diff: data.diff === null || data.diff === undefined ? null : Number(data.diff),
      score: data.score === null || data.score === undefined ? null : Number(data.score),
      hot: data.hot === null || data.hot === undefined ? null : Number(data.hot),
      sourceIndex: Number(data.sourceIndex ?? 0),
    };
  });

  const paths = Array.from(new Set(keywords.map((item) => item.path))).sort((a, b) =>
    a.localeCompare(b),
  );
  const ranks = Array.from(new Set(keywords.map((item) => item.rank))).sort((a, b) => a - b);
  const languages = Array.from(new Set(keywords.map((item) => item.languageCode))).sort((a, b) =>
    a.localeCompare(b),
  );

  return {
    count: project.keywordCount,
    keywords,
    paths,
    ranks,
    languages,
    ignoredRows: 0,
  };
}

export async function deleteUserProject(user: UserProfile | null, projectId: string) {
  if (!user) {
    throw new Error('Login required to delete a project.');
  }

  const keywordCollection = collection(db, 'users', user.uid, 'projects', projectId, 'keywords');
  let snapshot = await getDocs(query(keywordCollection, limit(BATCH_WRITE_LIMIT)));

  while (!snapshot.empty) {
    const batch = writeBatch(db);
    snapshot.docs.forEach((keywordDoc) => {
      batch.delete(keywordDoc.ref);
    });
    await batch.commit();
    snapshot = await getDocs(query(keywordCollection, limit(BATCH_WRITE_LIMIT)));
  }

  await deleteDoc(doc(db, 'users', user.uid, 'projects', projectId));
}

async function saveProject(user: UserProfile, projectName: string, parsed: ParsedPayload) {
  const projectRef = doc(collection(db, 'users', user.uid, 'projects'));
  const projectId = projectRef.id;

  await setDoc(
    projectRef,
    {
      name: projectName,
      projectName,
      path: parsed.paths[0] ?? 'path unknown',
      paths: parsed.paths,
      pathCount: parsed.paths.length,
      keywordCount: parsed.keywords.length,
      rankCount: parsed.ranks.length,
      ranks: parsed.ranks,
      createdAt: serverTimestamp(),
      lastSeenAt: serverTimestamp(),
      totalParses: 1,
      updatedBy: user.email,
      schemaVersion: 3,
    },
  );

  for (let start = 0; start < parsed.keywords.length; start += BATCH_WRITE_LIMIT) {
    const batch = writeBatch(db);
    const chunk = parsed.keywords.slice(start, start + BATCH_WRITE_LIMIT);

    chunk.forEach((item, offset) => {
      const sourceIndex = start + offset;
      const keywordRef = doc(
        db,
        'users',
        user.uid,
        'projects',
        projectId,
        'keywords',
        String(sourceIndex).padStart(6, '0'),
      );

      batch.set(keywordRef, {
        keyword: item.keyword,
        rank: item.rank,
        path: item.path,
        languageCode: item.languageCode,
        languageName: item.languageName,
        diff: item.diff,
        score: item.score ?? null,
        hot: item.hot ?? null,
        sourceIndex,
      });
    });

    await batch.commit();
  }

  return projectRef;
}
