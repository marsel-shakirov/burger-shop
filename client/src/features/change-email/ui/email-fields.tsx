import { useTranslation } from 'react-i18next';

import { FormField } from '@/shared/ui/form-field';
import { PasswordInput } from '@/shared/ui/password-input';
import { TextInput } from '@/shared/ui/text-input';

import type { EmailFormField } from '../model/change-email.types';

interface EmailFieldsProps {
  invalidField?: EmailFormField;
  errorId: string;
}

export const EmailFields = ({ invalidField, errorId }: EmailFieldsProps) => {
  const { t } = useTranslation('profile');

  return (
    <>
      <FormField label={t('newEmail')} invalid={invalidField === 'newEmail'} errorId={errorId}>
        {(controlProps) => (
          <TextInput
            {...controlProps}
            name="newEmail"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder={t('newEmailPlaceholder')}
            required
          />
        )}
      </FormField>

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
    </>
  );
};
