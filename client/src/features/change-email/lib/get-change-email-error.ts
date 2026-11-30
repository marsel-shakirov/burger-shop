import { isApiError, isNetworkError } from '@/shared/api';

import type { EmailFormError } from '../model/change-email.types';

export const getChangeEmailError = (error: unknown): EmailFormError => {
  if (isNetworkError(error)) {
    return { key: 'network' };
  }

  if (isApiError(error)) {
    switch (error.code) {
      case 'invalid_current_password':
        return { key: 'invalidCurrentPassword', field: 'currentPassword' };
      case 'same_email':
        return { key: 'sameEmail', field: 'newEmail' };
      case 'email_exists':
        return { key: 'emailInUse', field: 'newEmail' };
      case 'email_address_invalid':
        return { key: 'invalidEmailAddress', field: 'newEmail' };
      case 'over_email_send_rate_limit':
        return { key: 'tooManyEmails' };
      case 'over_request_rate_limit':
        return { key: 'tryAgainInOneHour' };
    }
  }

  return { key: 'changeEmailFailed' };
};
