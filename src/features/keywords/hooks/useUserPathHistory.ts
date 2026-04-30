import { useEffect, useState } from 'react';
import { App } from 'antd';
import { useAuth } from '../../../app/providers/authContext';
import { subscribeUserProjects } from '../services/userKeywordHistory';
import { subscribeLocalProjects } from '../services/localKeywordHistory';
import type { UserProjectItem } from '../types/history';

export function useUserPathHistory() {
  const { message } = App.useApp();
  const { user } = useAuth();
  const [items, setItems] = useState<UserProjectItem[]>([]);
  const [isLoading, setIsLoading] = useState(Boolean(user));
  const [firebaseItems, setFirebaseItems] = useState<UserProjectItem[]>([]);
  const [localItems, setLocalItems] = useState<UserProjectItem[]>([]);

  useEffect(() => {
    setItems([...localItems, ...firebaseItems.map((item) => ({ ...item, storageMode: 'firebase' as const }))]);
  }, [firebaseItems, localItems]);

  useEffect(() => subscribeLocalProjects(setLocalItems), []);

  useEffect(() => {
    setIsLoading(Boolean(user));

    return subscribeUserProjects(
      user,
      (nextItems) => {
        setFirebaseItems(nextItems);
        setIsLoading(false);
      },
      () => {
        setIsLoading(false);
        message.warning('Path history is unavailable. Check Firestore rules or enable Firestore.');
      },
    );
  }, [message, user]);

  return { items, isLoading };
}
