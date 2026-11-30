import { useMutation } from '@tanstack/react-query';
import { type SubmitEvent, useId, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { setSessionUser } from '@/entities/session';
import { useErrorTranslation } from '@/shared/i18n';
import { Button } from '@/shared/ui/button';
import { FormAlert } from '@/shared/ui/form-alert';
import { FormField } from '@/shared/ui/form-field';
import { PasswordInput } from '@/shared/ui/password-input';
import { PasswordLengthHint } from '@/shared/ui/password-length-hint';
import { TextInput } from '@/shared/ui/text-input';

import { signUp } from '../api/sign-up';
import { getSignUpErrorMessage } from '../lib/get-sign-up-error-message';
import { readSignUpForm } from '../lib/read-sign-up-form';
import type { SignUpFormError } from '../model/sign-up.types';

interface SignUpFormProps {
  defaultEmail?: string;
  onEmailSent: (email: string) => void;
}

export const SignUpForm = ({ defaultEmail, onEmailSent }: SignUpFormProps) => {
  const { t } = useTranslation('auth');
  const translateError = useErrorTranslation();

  const passwordHintId = useId();
  const errorId = useId();
  const [passwordLength, setPasswordLength] = useState(0);
  const [validationError, setValidationError] = useState<SignUpFormError | null>(null);
  const { mutate, isPending, error, reset } = useMutation({ mutationFn: signUp });

  const errorMessage = translateError(validationError ?? (error && getSignUpErrorMessage(error)));
  const isServerError = !validationError && !!error;

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = readSignUpForm(new FormData(event.currentTarget));

    if (!result.ok) {
      setValidationError(result.error);
      return;
    }

    const { credentials } = result;

    mutate(credentials, {
      onSuccess: (user) => {
        if (user) {
          setSessionUser(user);
        } else {
          onEmailSent(credentials.email);
        }
      },
    });
  };

  const handleInput = () => {
    setValidationError(null);

    if (error) {
      reset();
    }
  };

  return (
    <form onSubmit={handleSubmit} onInput={handleInput} className="flex flex-col gap-y-5">
      <FormField label={t('email')} invalid={isServerError} errorId={errorId}>
        {(controlProps) => (
          <TextInput
            {...controlProps}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder={t('emailPlaceholder')}
            defaultValue={defaultEmail}
            required
          />
        )}
      </FormField>

      <FormField
        label={t('password')}
        invalid={isServerError}
        errorId={errorId}
        hintId={passwordHintId}
      >
        {(controlProps) => (
          <>
            <PasswordInput
              {...controlProps}
              name="password"
              autoComplete="new-password"
              placeholder={t('choosePasswordPlaceholder')}
              required
              onChange={(event) => setPasswordLength(event.currentTarget.value.length)}
            />
            <PasswordLengthHint id={passwordHintId} length={passwordLength} />
          </>
        )}
      </FormField>

      <FormField
        label={t('repeatPassword')}
        invalid={validationError?.field === 'confirmPassword'}
        errorId={errorId}
      >
        {(controlProps) => (
          <PasswordInput
            {...controlProps}
            name="confirmPassword"
            autoComplete="new-password"
            placeholder={t('repeatPasswordPlaceholder')}
            required
          />
        )}
      </FormField>

      {errorMessage && <FormAlert id={errorId}>{errorMessage}</FormAlert>}

      <div className="border-t border-dashed border-stone-300 pt-5">
        <Button type="submit" pending={isPending} className="w-full">
          {isPending ? t('creatingProfile') : t('createProfile')}
        </Button>
      </div>
    </form>
  );
};
