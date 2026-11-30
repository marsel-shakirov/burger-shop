import { isApiError, isNetworkError } from '@/shared/api';
import type { ErrorMessage } from '@/shared/i18n';

export const getSignInErrorMessage = (error: unknown): ErrorMessage => {
  if (isNetworkError(error)) {
    return { key: 'network' };
  }

  if (isApiError(error)) {
    switch (error.code) {
      case 'invalid_credentials':
        return { key: 'invalidCredentials' };
      case 'email_not_confirmed':
        return { key: 'emailNotConfirmed' };
      case 'over_request_rate_limit':
        return { key: 'tryAgainInOneMinute' };
    }
  }

  return { key: 'signInFailed' };
};
