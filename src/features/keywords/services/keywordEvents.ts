import type { UserProfile } from '../../../types/user';

export type CopyEventPayload = {
  action: string;
  itemCount: number;
  format: string;
  user: UserProfile | null;
};

export function trackCopyEvent(payload: CopyEventPayload) {
  void payload;
}

export function saveParseSnapshot(user: UserProfile | null, rawInput: string) {
  void user;
  void rawInput;
}
