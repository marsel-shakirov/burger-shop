import { useId } from 'react';
import { useTranslation } from 'react-i18next';

import { ModalForm } from '@/shared/ui/modal-form';

import { useChangePasswordForm } from '../model/use-change-password-form';
import { PasswordFields } from './password-fields';

interface ChangePasswordModalProps {
  email: string;
  open: boolean;
  onClose: () => void;
  onChanged: () => void;
}

export const ChangePasswordModal = ({
  email,
  open,
  onClose,
  onChanged,
}: ChangePasswordModalProps) => {
  const { t } = useTranslation(['profile', 'common']);

  const errorId = useId();
  const { formError, isPending, handleSubmit, handleInput } = useChangePasswordForm({ onChanged });

  return (
    <ModalForm
      open={open}
      onClose={onClose}
      title={t('changePasswordTitle')}
      errorId={errorId}
      errorMessage={formError?.message}
      isPending={isPending}
      submitLabel={t('changePassword')}
      pendingLabel={t('common:saving')}
      onSubmit={handleSubmit}
      onInput={handleInput}
    >
      <input type="email" autoComplete="username" value={email} readOnly hidden />

      <PasswordFields invalidField={formError?.field} errorId={errorId} />
    </ModalForm>
  );
};
