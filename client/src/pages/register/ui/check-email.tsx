import { Trans, useTranslation } from 'react-i18next';

interface CheckEmailProps {
  email: string;
  onChangeEmail: () => void;
}

export const CheckEmail = ({ email, onChangeEmail }: CheckEmailProps) => {
  const { t } = useTranslation(['auth', 'profile']);

  return (
    <div className="flex flex-col gap-y-5">
      <h1 ref={(node) => node?.focus()} tabIndex={-1} className="text-2xl outline-none sm:text-3xl">
        {t('checkEmail')}
      </h1>

      <p className="text-base/relaxed">
        <Trans
          t={t}
          i18nKey="confirmEmail"
          values={{ email }}
          components={{ email: <strong className="break-all" /> }}
        />
      </p>

      <div className="flex flex-col gap-y-3 border-t border-dashed border-stone-300 pt-5">
        <p className="text-sm text-stone-500">{t('checkSpam')}</p>
        <button
          type="button"
          onClick={onChangeEmail}
          className="h-12 w-full cursor-pointer rounded-md border border-stone-400 bg-white font-bold text-stone-900 focus-ring transition-colors duration-150 hover:border-stone-900"
        >
          {t('profile:editEmail')}
        </button>
      </div>
    </div>
  );
};
