import { useId } from 'react';
import { useTranslation } from 'react-i18next';

import { normalizeLocalPhone } from '@/shared/lib';
import { FormField } from '@/shared/ui/form-field';
import { PhoneInput } from '@/shared/ui/phone-input';

interface PhoneFieldProps {
  phone: string | null;
  invalid: boolean;
  errorId: string;
}

export const PhoneField = ({ phone, invalid, errorId }: PhoneFieldProps) => {
  const { t } = useTranslation('profile');

  const hintId = useId();
  const localPhone = normalizeLocalPhone(phone ?? '');
  const legacyPhone = phone && !localPhone ? phone : null;

  return (
    <FormField
      label={t('orderContactNumber')}
      invalid={invalid}
      errorId={errorId}
      hintId={legacyPhone ? hintId : undefined}
    >
      {(controlProps) => (
        <>
          <PhoneInput {...controlProps} name="phone" defaultValue={localPhone ?? ''} />
          {legacyPhone && (
            <p id={hintId} className="text-sm text-stone-600">
              {t('legacyPhone', { phone: legacyPhone })}
            </p>
          )}
        </>
      )}
    </FormField>
  );
};
