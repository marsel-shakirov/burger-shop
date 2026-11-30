import { isApiError, isNetworkError } from '@/shared/api';
import type { ErrorMessage } from '@/shared/i18n';
import { getWeakPasswordMessage } from '@/shared/lib';

export const getSignUpErrorMessage = (error: unknown): ErrorMessage => {
  if (isNetworkError(error)) {
    return { key: 'network' };
  }

  if (isApiError(error)) {
    switch (error.code) {
      case 'user_already_exists':
      case 'email_exists':
        return { key: 'profileAlreadyExists' };
      case 'weak_password':
        return getWeakPasswordMessage(error.reasons);
      case 'email_address_invalid':
        return { key: 'invalidEmailAddress' };
      case 'over_email_send_rate_limit':
        return { key: 'tooManyEmails' };
      case 'over_request_rate_limit':
        return { key: 'tryAgainInOneMinute' };
      case 'signup_disabled':
        return { key: 'signUpDisabled' };
    }
  }

  return { key: 'signUpFailed' };
};
