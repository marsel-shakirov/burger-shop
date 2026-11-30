import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import i18next from 'i18next';

import { profileQueryOptions, updateProfile } from '@/entities/profile';
import { getSessionState } from '@/entities/session';
import { type Language, useLanguage } from '@/shared/i18n';

export const useProfileLanguageSettings = (userId: string | undefined) => {
  const queryClient = useQueryClient();
  const activeLanguage = useLanguage();
  const options = profileQueryOptions(userId ?? '');
  const profile = useQuery({ ...options, enabled: Boolean(userId) });
  const { mutate, variables, isPending, isError } = useMutation({
    mutationFn: ({ userId, locale }: { userId: string; locale: Language }) => {
      if (getSessionState().user?.id !== userId) throw new Error('Session changed');
      return updateProfile({ locale });
    },
    onSuccess: async (updated, { userId }) => {
      const { queryKey } = profileQueryOptions(userId);
      await queryClient.cancelQueries({ queryKey, exact: true });
      if (getSessionState().user?.id !== userId) return;

      queryClient.setQueryData(queryKey, (current) =>
        current ? { ...current, locale: updated.locale } : updated,
      );
      if (updated.locale && updated.locale !== i18next.resolvedLanguage) {
        await i18next.changeLanguage(updated.locale);
      }
    },
  });
  const isSaving = isPending && variables?.userId === userId;

  const saveLanguage = (locale: Language) => {
    if (!userId || isSaving || profile.isPending || profile.data?.locale === locale) return;

    mutate({ userId, locale });
  };

  return {
    activeLanguage,
    saveLanguage,
    isSaving,
    isDisabled: profile.isPending || isSaving,
    hasSaveError: isError && variables?.userId === userId,
  };
};
