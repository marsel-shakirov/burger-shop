import { describe, expect, it } from 'vitest';

import { ApiError } from '@/shared/api';

import { getSignUpErrorMessage } from './get-sign-up-error-message';

const FALLBACK_MESSAGE = { key: 'signUpFailed' };

const apiError = (code?: string, reasons?: string[]) => new ApiError(400, { code, reasons });

describe('getSignUpErrorMessage: сетевые и неизвестные ошибки', () => {
  it('сообщает об отсутствии связи при сетевой ошибке', () => {
    expect(getSignUpErrorMessage(new TypeError('Failed to fetch'))).toEqual({ key: 'network' });
  });

  it.each([
    ['обычная ошибка', new Error('boom')],
    ['строка', 'boom'],
    ['null', null],
    ['undefined', undefined],
  ])('возвращает общее сообщение, если ошибка — %s', (_label, error) => {
    expect(getSignUpErrorMessage(error)).toEqual(FALLBACK_MESSAGE);
  });

  it('возвращает общее сообщение для ApiError без кода', () => {
    expect(getSignUpErrorMessage(apiError())).toEqual(FALLBACK_MESSAGE);
  });

  it('возвращает общее сообщение для неизвестного кода', () => {
    expect(getSignUpErrorMessage(apiError('unexpected_failure'))).toEqual(FALLBACK_MESSAGE);
  });
});

describe('getSignUpErrorMessage: коды ошибок API', () => {
  it.each([
    ['user_already_exists', { key: 'profileAlreadyExists' }],
    ['email_exists', { key: 'profileAlreadyExists' }],
    ['email_address_invalid', { key: 'invalidEmailAddress' }],
    ['over_email_send_rate_limit', { key: 'tooManyEmails' }],
    ['over_request_rate_limit', { key: 'tryAgainInOneMinute' }],
    ['signup_disabled', { key: 'signUpDisabled' }],
  ])('для кода %s возвращает понятное сообщение', (code, message) => {
    expect(getSignUpErrorMessage(apiError(code))).toEqual(message);
  });

  it('не зависит от HTTP-статуса ответа', () => {
    const error = new ApiError(429, { code: 'over_request_rate_limit' });

    expect(getSignUpErrorMessage(error)).toEqual({ key: 'tryAgainInOneMinute' });
  });
});

describe('getSignUpErrorMessage: слабый пароль', () => {
  it('передаёт причины в общее сообщение о слабом пароле', () => {
    expect(getSignUpErrorMessage(apiError('weak_password', ['pwned']))).toEqual({
      key: 'passwordLeaked',
    });
  });
});
