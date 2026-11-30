import { isApiError, isNetworkError } from '@/shared/api';
import { getWeakPasswordMessage } from '@/shared/lib';

import type { PasswordFormError } from '../model/change-password.types';

export const getChangePasswordError = (error: unknown): PasswordFormError => {
  if (isNetworkError(error)) {
    return { key: 'network' };
  }

  if (isApiError(error)) {
    switch (error.code) {
      case 'invalid_current_password':
        return { key: 'invalidCurrentPassword', field: 'currentPassword' };
      case 'weak_password':
        return { ...getWeakPasswordMessage(error.reasons), field: 'newPassword' };
      case 'same_password':
        return { key: 'samePassword', field: 'newPassword' };
      case 'over_request_rate_limit':
        return { key: 'tryAgainInFifteenMinutes' };
      case 'reauthentication_needed':
        return { key: 'reauthenticate' };
    }
  }

  return { key: 'changePasswordFailed' };
};
