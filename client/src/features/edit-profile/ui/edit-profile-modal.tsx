import { useId } from 'react';
import { useTranslation } from 'react-i18next';

import type { Profile } from '@/entities/profile';
import { useErrorTranslation } from '@/shared/i18n';
import { ModalForm } from '@/shared/ui/modal-form';

import type { ProfileSection } from '../model/edit-profile.types';
import { useEditProfileForm } from '../model/use-edit-profile-form';
import { PersonalFields } from './personal-fields';
import { PhoneField } from './phone-field';

interface EditProfileModalProps {
  userId: string;
  profile: Profile;
  section: ProfileSection;
  open: boolean;
  onClose: () => void;
}

export const EditProfileModal = ({
  userId,
  profile,
  section,
  open,
  onClose,
}: EditProfileModalProps) => {
  const { t } = useTranslation(['common', 'profile']);
  const translateError = useErrorTranslation();

  const errorId = useId();
  const { formError, isPending, handleSubmit, handleInput } = useEditProfileForm({
    userId,
    profile,
    section,
    onClose,
  });

  return (
    <ModalForm
      open={open}
      onClose={onClose}
      title={section === 'personal' ? t('profile:personalDetails') : t('phone')}
      errorId={errorId}
      errorMessage={translateError(formError)}
      isPending={isPending}
      submitLabel={t('save')}
      pendingLabel={t('saving')}
      onSubmit={handleSubmit}
      onInput={handleInput}
    >
      {section === 'personal' ? (
        <PersonalFields profile={profile} invalidField={formError?.field} errorId={errorId} />
      ) : (
        <PhoneField
          phone={profile.phone}
          invalid={formError?.field === 'phone'}
          errorId={errorId}
        />
      )}
    </ModalForm>
  );
};
