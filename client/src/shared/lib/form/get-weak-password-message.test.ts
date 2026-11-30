import { describe, expect, it } from 'vitest';

import { getWeakPasswordMessage } from './get-weak-password-message';

describe('getWeakPasswordMessage', () => {
  it('сообщает об утечке, если пароль найден в базе утечек', () => {
    expect(getWeakPasswordMessage(['pwned'])).toEqual({ key: 'passwordLeaked' });
  });

  it('сообщает о допустимой длине пароля', () => {
    expect(getWeakPasswordMessage(['length'])).toEqual({
      key: 'passwordLength',
      params: { min: 8, max: 72 },
    });
  });

  it('ставит утечку выше длины, если причин несколько', () => {
    expect(getWeakPasswordMessage(['length', 'pwned'])).toEqual({ key: 'passwordLeaked' });
  });

  it.each([
    ['причины не переданы', undefined],
    ['список причин пуст', []],
    ['причина неизвестна', ['characters']],
  ])('требует сложный пароль, если %s', (_label, reasons) => {
    expect(getWeakPasswordMessage(reasons)).toEqual({ key: 'passwordRequirements' });
  });
});
