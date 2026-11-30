import { authFetch, createApiError, readJson } from '@/shared/api';

import type { Profile } from '../model/profile.types';

export const updateProfile = async (data: Partial<Profile>): Promise<Profile> => {
  const response = await authFetch('/api/profile', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw await createApiError(response);
  }

  return readJson<Profile>(response);
};
