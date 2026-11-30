import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from '@/shared/config';
import { getFormString, getWeakPasswordMessage } from '@/shared/lib';

import type { PasswordChange, PasswordFormError } from '../model/change-password.types';

type ReadResult = { ok: true; change: PasswordChange } | { ok: false; error: PasswordFormError };

export const readPasswordForm = (formData: FormData): ReadResult => {
  const currentPassword = getFormString(formData, 'currentPassword');
  const newPassword = getFormString(formData, 'newPassword');
  const confirmPassword = getFormString(formData, 'confirmPassword');

  if (!currentPassword) {
    return {
      ok: false,
      error: { key: 'currentPasswordRequired', field: 'currentPassword' },
    };
  }

  if (newPassword.length < PASSWORD_MIN_LENGTH || newPassword.length > PASSWORD_MAX_LENGTH) {
    return {
      ok: false,
      error: { ...getWeakPasswordMessage(['length']), field: 'newPassword' },
    };
  }

  if (newPassword === currentPassword) {
    return { ok: false, error: { key: 'samePassword', field: 'newPassword' } };
  }

  if (confirmPassword !== newPassword) {
    return {
      ok: false,
      error: { key: 'passwordsMismatch', field: 'confirmPassword' },
    };
  }

  return { ok: true, change: { currentPassword, newPassword } };
};
