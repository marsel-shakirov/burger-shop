import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { useSessionUser } from '@/entities/session';
import { routes } from '@/shared/config';
import { Container } from '@/shared/ui/container';
import { ArrowIcon } from '@/shared/ui/icon';
import { PageMeta } from '@/shared/ui/page-meta';

import { useProfileLanguageSettings } from '../../model/use-profile-language-settings';
import englishFlag from './assets/flag-gb.svg?url';
import russianFlag from './assets/flag-ru.svg?url';

const languageOptions = [
  { language: 'ru', label: 'languageRussian', flag: russianFlag },
  { language: 'en', label: 'languageEnglish', flag: englishFlag },
] as const;

export const ProfileSettingsPage = () => {
  const { t } = useTranslation(['profile', 'common']);
  const user = useSessionUser();
  const { activeLanguage, saveLanguage, isSaving, isDisabled, hasSaveError } =
    useProfileLanguageSettings(user?.id);

  if (!user) return null;

  return (
    <main className="flex flex-1 bg-paper text-stone-900">
      <PageMeta title={t('settings')} noindex />
      <Container className="max-w-260 px-4 pt-5 pb-10 sm:px-8 md:pt-9 md:pb-20">
        <Link
          to={routes.profile}
          className="mb-4 inline-flex min-h-10 items-center gap-x-2 rounded-sm text-sm font-bold text-stone-600 focus-ring transition-colors duration-150 hover:text-stone-900"
        >
          <ArrowIcon className="size-3" />
          {t('back')}
        </Link>

        <div className="max-w-2xl">
          <header className="mb-3">
            <h1 className="font-display text-3xl font-extrabold sm:text-4xl">{t('settings')}</h1>
          </header>

          <section aria-labelledby="preferences-title" className="max-w-xl border-stone-200">
            <h2 id="preferences-title" className="py-3 text-xs font-bold text-stone-600">
              {t('settingsDescription')}
            </h2>
            <fieldset disabled={isDisabled} className="border-t border-stone-200 py-4">
              <legend className="sr-only">{t('interfaceLanguage')}</legend>
              <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-6">
                <div className="flex min-w-0 shrink-0">
                  <h3 className="text-xs font-bold text-stone-900 sm:text-sm">
                    {t('interfaceLanguage')}
                  </h3>
                </div>
                <div className="p-1">
                  <div className="inline-flex shrink-0 gap-1 rounded-full bg-stone-100">
                    {languageOptions.map(({ language, label, flag }) => (
                      <label key={language} lang={language} className="cursor-pointer">
                        <input
                          className="peer sr-only"
                          type="radio"
                          name="interface-language"
                          value={language}
                          checked={activeLanguage === language}
                          onChange={() => {
                            if (activeLanguage !== language) saveLanguage(language);
                          }}
                          onClick={() => {
                            if (activeLanguage === language) saveLanguage(language);
                          }}
                        />
                        <span className="flex min-h-10 items-center gap-2 rounded-full px-3 text-xs font-bold text-stone-600 transition-colors peer-checked:bg-white peer-checked:text-stone-900 peer-checked:shadow-sm peer-focus-visible:ring-2 peer-focus-visible:ring-ketchup peer-focus-visible:ring-offset-2 sm:text-sm">
                          <img
                            src={flag}
                            alt=""
                            aria-hidden="true"
                            className="h-4 w-6 shrink-0 rounded-[3px] object-cover shadow-sm sm:h-5 sm:w-7"
                          />
                          {t(label)}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </fieldset>
            {isSaving && (
              <p role="status" className="text-sm text-stone-600">
                {t('common:saving')}
              </p>
            )}
            {hasSaveError && (
              <p role="alert" className="text-sm text-red-700">
                {t('languageSaveFailed')}
              </p>
            )}
          </section>
        </div>
      </Container>
    </main>
  );
};
