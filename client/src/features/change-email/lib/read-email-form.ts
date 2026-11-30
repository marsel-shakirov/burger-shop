import { getFormString } from '@/shared/lib';

import type { EmailChange, EmailFormError } from '../model/change-email.types';

type ReadResult = { ok: true; change: EmailChange } | { ok: false; error: EmailFormError };

export const readEmailForm = (formData: FormData, currentEmail: string): ReadResult => {
  const newEmail = getFormString(formData, 'newEmail').trim();
  const currentPassword = getFormString(formData, 'currentPassword');

  if (!newEmail) {
    return { ok: false, error: { key: 'newEmailRequired', field: 'newEmail' } };
  }

  if (newEmail.toLowerCase() === currentEmail.toLowerCase()) {
    return { ok: false, error: { key: 'sameEmail', field: 'newEmail' } };
  }

  if (!currentPassword) {
    return {
      ok: false,
      error: { key: 'currentPasswordRequired', field: 'currentPassword' },
    };
  }

  return { ok: true, change: { newEmail, currentPassword } };
};
