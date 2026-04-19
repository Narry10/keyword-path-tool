import { useEffect, useState } from 'react';
import { App } from 'antd';
import { useAuth } from '../../../app/providers/authContext';
import { subscribeUserProjects } from '../services/userKeywordHistory';
import type { UserProjectItem } from '../types/history';

export function useUserPathHistory() {
  const { message } = App.useApp();
  const { user } = useAuth();
  const [items, setItems] = useState<UserProjectItem[]>([]);
  const [isLoading, setIsLoading] = useState(Boolean(user));

  useEffect(() => {
    setIsLoading(Boolean(user));

    return subscribeUserProjects(
      user,
      (nextItems) => {
        setItems(nextItems);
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
