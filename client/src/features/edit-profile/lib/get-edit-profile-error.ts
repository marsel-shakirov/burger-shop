import { isApiError, isNetworkError } from '@/shared/api';

import { NAME_MAX_LENGTH } from '../config/edit-profile.constants';
import type { ProfileFormError } from '../model/edit-profile.types';

const invalidFieldErrors = new Map<string, ProfileFormError>([
  ['invalid_name', { field: 'name', key: 'nameTooLong', params: { max: NAME_MAX_LENGTH } }],
  ['invalid_phone', { field: 'phone', key: 'checkPhone' }],
  ['invalid_birth_date', { field: 'birthDate', key: 'checkBirthDate' }],
  ['invalid_gender', { field: 'gender', key: 'invalidGender' }],
]);

export const getEditProfileError = (error: unknown): ProfileFormError => {
  if (isNetworkError(error)) {
    return { key: 'network' };
  }

  const fieldError =
    isApiError(error) && error.code ? invalidFieldErrors.get(error.code) : undefined;

  return fieldError ?? { key: 'saveProfileFailed' };
};
