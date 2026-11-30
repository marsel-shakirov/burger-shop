import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { FormField } from '@/shared/ui/form-field';
import { PasswordInput } from '@/shared/ui/password-input';
import { PasswordLengthHint } from '@/shared/ui/password-length-hint';

import type { PasswordFormField } from '../model/change-password.types';

interface PasswordFieldsProps {
  invalidField?: PasswordFormField;
  errorId: string;
}

export const PasswordFields = ({ invalidField, errorId }: PasswordFieldsProps) => {
  const { t } = useTranslation(['profile', 'auth']);

  const passwordHintId = useId();
  const [newPasswordLength, setNewPasswordLength] = useState(0);

  return (
    <>
      <FormField
        label={t('currentPassword')}
        invalid={invalidField === 'currentPassword'}
        errorId={errorId}
      >
        {(controlProps) => (
          <PasswordInput
            {...controlProps}
            name="currentPassword"
            autoComplete="current-password"
            placeholder={t('currentPasswordPlaceholder')}
            required
          />
        )}
      </FormField>

      <FormField
        label={t('newPassword')}
        invalid={invalidField === 'newPassword'}
        errorId={errorId}
        hintId={passwordHintId}
      >
        {(controlProps) => (
          <>
            <PasswordInput
              {...controlProps}
              name="newPassword"
              autoComplete="new-password"
              placeholder={t('newPasswordPlaceholder')}
              required
              onChange={(event) => setNewPasswordLength(event.currentTarget.value.length)}
            />
            <PasswordLengthHint id={passwordHintId} length={newPasswordLength} />
          </>
        )}
      </FormField>

      <FormField
        label={t('auth:repeatPassword')}
        invalid={invalidField === 'confirmPassword'}
        errorId={errorId}
      >
        {(controlProps) => (
          <PasswordInput
            {...controlProps}
            name="confirmPassword"
            autoComplete="new-password"
            placeholder={t('repeatNewPasswordPlaceholder')}
            required
          />
        )}
      </FormField>
    </>
  );
};
