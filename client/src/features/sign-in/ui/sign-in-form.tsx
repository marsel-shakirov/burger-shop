import { useMutation } from '@tanstack/react-query';
import { type SubmitEvent, useId } from 'react';
import { useTranslation } from 'react-i18next';

import { setSessionUser } from '@/entities/session';
import { useErrorTranslation } from '@/shared/i18n';
import { getFormString } from '@/shared/lib';
import { Button } from '@/shared/ui/button';
import { FormAlert } from '@/shared/ui/form-alert';
import { FormField } from '@/shared/ui/form-field';
import { PasswordInput } from '@/shared/ui/password-input';
import { TextInput } from '@/shared/ui/text-input';

import { signIn } from '../api/sign-in';
import { getSignInErrorMessage } from '../lib/get-sign-in-error-message';
import { TestUserButtons } from './test-user-button';

export const SignInForm = () => {
  const { t } = useTranslation('auth');
  const translateError = useErrorTranslation();

  const errorId = useId();
  const { mutate, isPending, error, reset } = useMutation({
    mutationFn: signIn,
    onSuccess: (user) => setSessionUser(user),
  });

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    mutate({
      email: getFormString(formData, 'email').trim(),
      password: getFormString(formData, 'password'),
    });
  };

  const handleInput = () => {
    if (error) {
      reset();
    }
  };

  return (
    <form onSubmit={handleSubmit} onInput={handleInput} className="flex flex-col gap-y-5">
      <FormField label={t('email')} invalid={!!error} errorId={errorId}>
        {(controlProps) => (
          <TextInput
            {...controlProps}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder={t('emailPlaceholder')}
            required
          />
        )}
      </FormField>

      <FormField label={t('password')} invalid={!!error} errorId={errorId}>
        {(controlProps) => (
          <PasswordInput
            {...controlProps}
            name="password"
            autoComplete="current-password"
            placeholder={t('passwordPlaceholder')}
            required
          />
        )}
      </FormField>

      {error && <FormAlert id={errorId}>{translateError(getSignInErrorMessage(error))}</FormAlert>}

      <div className="flex items-center gap-x-2">
        <p className="font-bold">{t('testUsers')} </p>
        <TestUserButtons />
      </div>

      <div className="border-t border-dashed border-stone-300 pt-5">
        <Button type="submit" pending={isPending} className="w-full">
          {isPending ? t('signingIn') : t('signInAction')}
        </Button>
      </div>
    </form>
  );
};
