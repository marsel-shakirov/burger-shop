import { useId } from 'react';
import { useTranslation } from 'react-i18next';

import { useErrorTranslation } from '@/shared/i18n';
import { ModalForm } from '@/shared/ui/modal-form';

import { useChangeEmailForm } from '../model/use-change-email-form';
import { EmailFields } from './email-fields';

interface ChangeEmailModalProps {
  email: string;
  open: boolean;
  onClose: () => void;
  onRequested: (newEmail: string) => void;
}

export const ChangeEmailModal = ({ email, open, onClose, onRequested }: ChangeEmailModalProps) => {
  const { t } = useTranslation('profile');
  const translateError = useErrorTranslation();

  const errorId = useId();
  const { formError, isPending, handleSubmit, handleInput } = useChangeEmailForm({
    currentEmail: email,
    onRequested,
  });

  return (
    <ModalForm
      open={open}
      onClose={onClose}
      title={t('changeEmail')}
      errorId={errorId}
      errorMessage={translateError(formError)}
      isPending={isPending}
      submitLabel={t('sendEmail')}
      pendingLabel={t('sendingEmail')}
      onSubmit={handleSubmit}
      onInput={handleInput}
    >
      <p className="text-sm text-stone-500">{t('changeEmailHint')}</p>

      <input type="email" autoComplete="username" value={email} readOnly hidden />

      <EmailFields invalidField={formError?.field} errorId={errorId} />
    </ModalForm>
  );
};
