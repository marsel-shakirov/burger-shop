import type { Profile } from '@/entities/profile';
import type { FormError } from '@/shared/i18n';

export type ProfileSection = 'personal' | 'phone';

export type ProfileFormField = keyof Profile;

export type ProfileUpdate = Partial<Profile>;

export type ProfileFormError = FormError<ProfileFormField>;
