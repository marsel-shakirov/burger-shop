import { useId } from 'react';
import { useTranslation } from 'react-i18next';

import type { EmailNotice } from '@/features/change-email';
import { cn } from '@/shared/lib';
import { CheckCircleIcon } from '@/shared/ui/icon';

import { EditActionButton } from './edit-action-button';

const accountRowClassName =
  'grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-0.5 border-t border-stone-200 py-3 first:mt-3 last:pb-0';
const actionClassName = 'col-start-2 row-span-2 row-start-1 self-center';

interface AccountSectionProps {
  phone: string | null;
  email: string | null;
  emailNotice: EmailNotice | null;
  isPasswordChanged: boolean;
  onEditPhone: () => void;
  onEditEmail: () => void;
  onEditPassword: () => void;
}

export const AccountSection = ({
  phone,
  email,
  emailNotice,
  isPasswordChanged,
  onEditPhone,
  onEditEmail,
  onEditPassword,
}: AccountSectionProps) => {
  const { t } = useTranslation(['profile', 'common', 'auth']);

  const titleId = useId();
  const phoneAction = phone ? t('common:edit') : t('common:add');
  const emailNoticeMessage =
    emailNotice?.key === 'emailNotice.requested'
      ? t(emailNotice.key, { email: emailNotice.email })
      : emailNotice && t(emailNotice.key);

  return (
    <section
      aria-labelledby={titleId}
      className="min-w-0 rounded-[1.375rem] border border-stone-200 bg-white p-4 md:p-6"
    >
      <div className="flex flex-col gap-y-1.5">
        <h2 id={titleId} className="font-display text-base font-extrabold md:text-lg">
          {t('accountDetails')}
        </h2>
        <p className="text-sm text-stone-600">{t('accountDetailsHint')}</p>
      </div>

      <dl>
        <div className={accountRowClassName}>
          <dt className="text-xs text-stone-600">{t('common:phone')}</dt>
          <dd
            className={cn(
              'col-start-1 text-sm wrap-anywhere tabular-nums md:text-base',
              !phone && 'text-stone-600',
            )}
          >
            {phone ?? t('noPhone')}
          </dd>
          <dd className={actionClassName}>
            <EditActionButton
              onClick={onEditPhone}
              aria-label={t(phone ? 'editPhone' : 'addPhone')}
            >
              {phoneAction}
            </EditActionButton>
          </dd>
        </div>

        {email && (
          <div className={accountRowClassName}>
            <dt className="text-xs text-stone-600">{t('auth:email')}</dt>
            <dd className="col-start-1 flex min-w-0 items-center gap-x-1.5 text-sm md:text-base">
              <span className="min-w-0 wrap-anywhere">{email}</span>
              <CheckCircleIcon className="size-4 shrink-0 text-green-700" />
              <span className="sr-only">{t('emailVerified')}</span>
            </dd>
            <dd className={actionClassName}>
              <EditActionButton onClick={onEditEmail} aria-label={t('editEmail')}>
                {t('common:edit')}
              </EditActionButton>
            </dd>
            <dd className="contents">
              <span
                role="status"
                className={cn(
                  'col-span-2 mt-1 text-sm wrap-anywhere empty:absolute',
                  emailNotice?.tone === 'error' ? 'text-red-700' : 'text-green-700',
                )}
              >
                {emailNoticeMessage}
              </span>
            </dd>
          </div>
        )}

        {email && (
          <div className={accountRowClassName}>
            <dt className="text-xs text-stone-600">{t('auth:password')}</dt>
            <dd className="col-start-1 text-sm tracking-widest md:text-base">
              <span aria-hidden="true">••••••••</span>
              <span className="sr-only">{t('passwordSet')}</span>
            </dd>
            <dd className={actionClassName}>
              <EditActionButton onClick={onEditPassword} aria-label={t('editPassword')}>
                {t('common:edit')}
              </EditActionButton>
            </dd>
            <dd className="contents">
              <span role="status" className="col-span-2 mt-1 text-sm text-green-700 empty:absolute">
                {isPasswordChanged && t('passwordChanged')}
              </span>
            </dd>
          </div>
        )}
      </dl>
    </section>
  );
};
