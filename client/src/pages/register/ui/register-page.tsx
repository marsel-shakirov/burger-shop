import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { SignUpForm } from '@/features/sign-up';
import { routes } from '@/shared/config';
import { PageMeta } from '@/shared/ui/page-meta';
import { AuthCard } from '@/widgets/auth-card';

import { CheckEmail } from './check-email';

export const RegisterPage = () => {
  const { t } = useTranslation('auth');

  const [email, setEmail] = useState('');
  const [isEmailSent, setIsEmailSent] = useState(false);

  const handleEmailSent = (sentEmail: string) => {
    setEmail(sentEmail);
    setIsEmailSent(true);
  };

  return (
    <>
      <PageMeta title={t('signUp')} noindex />

      <AuthCard
        switchPrompt={t('hasProfile')}
        switchLinkTo={routes.login}
        switchLinkLabel={t('signInAction')}
      >
        {isEmailSent ? (
          <CheckEmail email={email} onChangeEmail={() => setIsEmailSent(false)} />
        ) : (
          <>
            <h1 className="text-2xl sm:text-3xl">{t('newProfile')}</h1>
            <SignUpForm defaultEmail={email} onEmailSent={handleEmailSent} />
          </>
        )}
      </AuthCard>
    </>
  );
};
