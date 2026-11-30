import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from '@/shared/config';
import type { ErrorMessage } from '@/shared/i18n';

export const getWeakPasswordMessage = (reasons: string[] = []): ErrorMessage => {
  if (reasons.includes('pwned')) {
    return { key: 'passwordLeaked' };
  }

  if (reasons.includes('length')) {
    return {
      key: 'passwordLength',
      params: { min: PASSWORD_MIN_LENGTH, max: PASSWORD_MAX_LENGTH },
    };
  }

  return { key: 'passwordRequirements' };
};
