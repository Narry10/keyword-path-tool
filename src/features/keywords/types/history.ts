export type UserProjectItem = {
  id: string;
  name: string;
  projectName: string;
  path: string;
  pathCount: number;
  totalParses: number;
  keywordCount: number;
  rankCount: number;
  lastSeenAt: Date | null;
  storageMode?: 'local' | 'firebase';
};
