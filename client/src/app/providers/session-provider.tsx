import type { PropsWithChildren } from 'react';

import { useCartStorageSync } from '@/entities/cart';
import { useSessionSync } from '@/entities/session';

import { useSyncProfileLanguage } from '../model/use-sync-profile-language';
import { useSyncUserData } from '../model/use-sync-user-data';

export function SessionProvider({ children }: PropsWithChildren) {
  useSessionSync();
  useSyncUserData();
  useSyncProfileLanguage();
  useCartStorageSync();

  return children;
}
