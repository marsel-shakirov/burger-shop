import type { FormError } from '@/shared/i18n';

import type { EMAIL_CHANGE_STATUSES } from '../config/change-email.constants';

export type EmailFormField = 'newEmail' | 'currentPassword';

export interface EmailChange {
  newEmail: string;
  currentPassword: string;
}

export type EmailFormError = FormError<EmailFormField>;

export type EmailChangeStatus = (typeof EMAIL_CHANGE_STATUSES)[number];

export type EmailNotice =
  | { key: 'emailNotice.requested'; email: string; tone: 'success' }
  | { key: 'emailNotice.changed' | 'emailNotice.confirmOther'; tone: 'success' }
  | { key: 'emailNotice.failed'; tone: 'error' };
