import { describe, expect, it } from 'vitest';

import { ApiError } from '@/shared/api';

import { getSignInErrorMessage } from './get-sign-in-error-message';

const FALLBACK_MESSAGE = { key: 'signInFailed' };

const apiError = (code?: string, status = 400) => new ApiError(status, { code });

describe('getSignInErrorMessage: сетевые и неизвестные ошибки', () => {
  it('сообщает об отсутствии связи при сетевой ошибке', () => {
    expect(getSignInErrorMessage(new TypeError('Failed to fetch'))).toEqual({ key: 'network' });
  });

  it.each([
    ['обычная ошибка', new Error('boom')],
    ['строка', 'boom'],
    ['null', null],
    ['undefined', undefined],
  ])('возвращает общее сообщение, если ошибка — %s', (_label, error) => {
    expect(getSignInErrorMessage(error)).toEqual(FALLBACK_MESSAGE);
  });

  it('возвращает общее сообщение для ApiError без кода', () => {
    expect(getSignInErrorMessage(apiError())).toEqual(FALLBACK_MESSAGE);
  });

  it.each(['unexpected_failure', 'weak_password', 'email_exists', 'signup_disabled'])(
    'возвращает общее сообщение для кода %s',
    (code) => {
      expect(getSignInErrorMessage(apiError(code))).toEqual(FALLBACK_MESSAGE);
    },
  );
});

describe('getSignInErrorMessage: коды ошибок API', () => {
  it.each([
    ['invalid_credentials', { key: 'invalidCredentials' }],
    ['email_not_confirmed', { key: 'emailNotConfirmed' }],
    ['over_request_rate_limit', { key: 'tryAgainInOneMinute' }],
  ])('для кода %s возвращает понятное сообщение', (code, message) => {
    expect(getSignInErrorMessage(apiError(code))).toEqual(message);
  });

  it('не зависит от HTTP-статуса ответа', () => {
    expect(getSignInErrorMessage(apiError('over_request_rate_limit', 429))).toEqual({
      key: 'tryAgainInOneMinute',
    });
  });
});
