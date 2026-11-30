import { describe, expect, it } from 'vitest';

import { getEmailNotice } from './get-email-notice';

describe('getEmailNotice', () => {
  it('без запроса и статуса ничего не показывает', () => {
    expect(getEmailNotice({ pendingEmail: null, status: null })).toBeNull();
  });

  it('после запроса называет новый адрес', () => {
    expect(getEmailNotice({ pendingEmail: 'new@example.com', status: null })).toEqual({
      key: 'emailNotice.requested',
      email: 'new@example.com',
      tone: 'success',
    });
  });

  it('новый запрос важнее статуса из ссылки', () => {
    expect(getEmailNotice({ pendingEmail: 'new@example.com', status: 'failed' })?.tone).toBe(
      'success',
    );
  });

  it.each([
    ['changed', 'emailNotice.changed', 'success'],
    ['confirm_other', 'emailNotice.confirmOther', 'success'],
    ['failed', 'emailNotice.failed', 'error'],
  ] as const)('для статуса %s выбирает уведомление', (status, key, tone) => {
    expect(getEmailNotice({ pendingEmail: null, status })).toEqual({ key, tone });
  });
});
