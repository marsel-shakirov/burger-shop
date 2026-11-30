import type { FormError } from '@/shared/i18n';
export type PasswordFormField = 'currentPassword' | 'newPassword' | 'confirmPassword';

export interface PasswordChange {
  currentPassword: string;
  newPassword: string;
}

export type PasswordFormError = FormError<PasswordFormField>;
