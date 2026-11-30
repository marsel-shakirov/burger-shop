import { useTranslation } from 'react-i18next';

import { SignInForm } from '@/features/sign-in';
import { routes } from '@/shared/config';
import { PageMeta } from '@/shared/ui/page-meta';
import { AuthCard } from '@/widgets/auth-card';

export const LoginPage = () => {
  const { t } = useTranslation('auth');

  return (
    <>
      <PageMeta title={t('signIn')} noindex />

      <AuthCard
        switchPrompt={t('noProfileYet')}
        switchLinkTo={routes.register}
        switchLinkLabel={t('createProfile')}
      >
        <h1 className="text-2xl sm:text-3xl">{t('signInTitle')}</h1>
        <SignInForm />
      </AuthCard>
    </>
  );
};
