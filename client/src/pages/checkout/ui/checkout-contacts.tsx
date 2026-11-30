import { useId } from 'react';
import { useTranslation } from 'react-i18next';

import { useErrorTranslation } from '@/shared/i18n';
import { Button } from '@/shared/ui/button';
import { FormAlert } from '@/shared/ui/form-alert';
import { FormField } from '@/shared/ui/form-field';
import { PhoneInput } from '@/shared/ui/phone-input';
import { TextInput } from '@/shared/ui/text-input';

import type { CheckoutContactValues } from '../lib/validate-checkout-contacts';
import { type CheckoutDraft, useContactFields } from '../model/use-contact-fields';

interface CheckoutContactsProps {
  userId: string;
  isPending: boolean;
  needsRetry: boolean;
  isBlocked: boolean;
  draft: CheckoutDraft;
  onConfirm: (contacts: CheckoutContactValues) => void;
}

export const PickupDetails = () => {
  const { t } = useTranslation('checkout');

  return (
    <dl className="grid grid-cols-2 gap-4 border-t border-dashed border-stone-300 pt-4 text-sm">
      <div>
        <dt className="text-stone-600">{t('fulfillment')}</dt>
        <dd className="font-bold">{t('pickup')}</dd>
      </div>
      <div>
        <dt className="text-stone-600">{t('payment')}</dt>
        <dd className="font-bold">{t('payOnPickup')}</dd>
      </div>
    </dl>
  );
};

export const CheckoutContacts = ({
  userId,
  isPending,
  needsRetry,
  isBlocked,
  draft,
  onConfirm,
}: CheckoutContactsProps) => {
  const { t } = useTranslation(['checkout', 'common']);
  const translateError = useErrorTranslation();

  const titleId = useId();
  const { values, nameError, phoneError, commentError, touchField, confirm } = useContactFields(
    userId,
    draft.values,
  );
  const { updateField } = draft;
  const nameErrorId = `${titleId}-name-error`;
  const phoneErrorId = `${titleId}-phone-error`;
  const commentErrorId = `${titleId}-comment-error`;
  const disabled = isPending || needsRetry;

  return (
    <form
      aria-labelledby={titleId}
      className="flex min-w-0 flex-col gap-5 rounded-xl bg-white p-5 shadow-(--shadow-base)"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        if (!disabled && !isBlocked) confirm(onConfirm);
      }}
    >
      <h2 id={titleId} className="text-lg font-bold">
        {t('contacts')}
      </h2>

      <FormField label={t('common:name')} invalid={Boolean(nameError)} errorId={nameErrorId}>
        {(controlProps) => (
          <>
            <TextInput
              {...controlProps}
              name="customerName"
              autoComplete="name"
              required
              disabled={disabled}
              value={values.customerName}
              onChange={(event) => updateField('customerName', event.target.value)}
              onBlur={() => touchField('customerName')}
            />
            {nameError && <FormAlert id={nameErrorId}>{translateError(nameError)}</FormAlert>}
          </>
        )}
      </FormField>

      <FormField label={t('common:phone')} invalid={Boolean(phoneError)} errorId={phoneErrorId}>
        {(controlProps) => (
          <>
            <PhoneInput
              {...controlProps}
              name="customerPhone"
              required
              disabled={disabled}
              value={values.customerPhone}
              onValueChange={(value) => updateField('customerPhone', value)}
              onBlur={() => touchField('customerPhone')}
            />
            {phoneError && <FormAlert id={phoneErrorId}>{translateError(phoneError)}</FormAlert>}
          </>
        )}
      </FormField>

      <FormField
        label={
          <>
            {t('comment')} <span className="font-normal text-stone-600">{t('optional')}</span>
          </>
        }
        invalid={Boolean(commentError)}
        errorId={commentErrorId}
      >
        {(controlProps) => (
          <>
            <textarea
              {...controlProps}
              name="customerComment"
              disabled={disabled}
              rows={3}
              className="w-full resize-y rounded-md border border-stone-400 bg-white px-4 py-3 text-base text-stone-900 focus-ring aria-invalid:border-red-600"
              value={values.customerComment}
              onChange={(event) => updateField('customerComment', event.target.value)}
              onBlur={() => touchField('customerComment')}
            />
            {commentError && (
              <FormAlert id={commentErrorId}>{translateError(commentError)}</FormAlert>
            )}
          </>
        )}
      </FormField>

      <PickupDetails />
      <Button type="submit" pending={isPending} disabled={needsRetry || isBlocked}>
        {isPending ? t('submitting') : t('submit')}
      </Button>
    </form>
  );
};
