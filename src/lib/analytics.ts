import { logEvent, setUserId } from 'firebase/analytics';
import { analyticsReady } from './firebase';
import type { UserProfile } from '../types/user';

type AnalyticsParam = string | number | boolean | null | undefined;

export function trackEvent(eventName: string, params: Record<string, AnalyticsParam> = {}) {
  void analyticsReady
    .then((analytics) => {
      if (!analytics) {
        return;
      }

      logEvent(analytics, eventName, compactParams(params));
    })
    .catch(() => {
      // Analytics must never block the keyword workflow.
    });
}

export function identifyAnalyticsUser(user: UserProfile | null) {
  void analyticsReady
    .then((analytics) => {
      if (!analytics) {
        return;
      }

      setUserId(analytics, user?.uid ?? null);
    })
    .catch(() => {
      // Ignore unsupported browsers and blocked analytics.
    });
}

function compactParams(params: Record<string, AnalyticsParam>) {
  return Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== null && value !== undefined),
  ) as Record<string, string | number | boolean>;
}
