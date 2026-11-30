import type { Profile } from '@/entities/profile';
import type { FormError } from '@/shared/i18n';

export type ProfileSection = 'personal' | 'phone';

export type ProfileFormField = Exclude<keyof Profile, 'locale'>;

export type ProfileUpdate = Partial<Pick<Profile, ProfileFormField>>;

export type ProfileFormError = FormError<ProfileFormField>;
