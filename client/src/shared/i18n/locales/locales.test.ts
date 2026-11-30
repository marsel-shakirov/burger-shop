import { describe, expect, it } from 'vitest';

import { en } from './en';
import { ru } from './ru';

type Messages = {
  readonly [key: string]: string | Messages | readonly string[];
};

const pluralSuffix = /_(zero|one|two|few|many|other)$/u;

const flatten = (messages: Messages | readonly string[], prefix = ''): [string, string][] => {
  const entries: [string, string | Messages | readonly string[]][] = Object.entries(messages);

  return entries.flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return typeof value === 'string' ? [[path, value]] : flatten(value, path);
  });
};

const parameters = (message: string) =>
  [...new Set([...message.matchAll(/\{\{\s*(\w+)\b[^}]*\}\}/gu)].map((match) => match[1]))].sort();

const groupMessages = (messages: Messages) => {
  const groups = new Map<string, Map<string, string>>();

  for (const [path, message] of flatten(messages)) {
    const key = path.replace(pluralSuffix, '');
    const form = path.match(pluralSuffix)?.[1] ?? 'default';
    const forms = groups.get(key) ?? new Map<string, string>();
    forms.set(form, message);
    groups.set(key, forms);
  }

  return groups;
};

const russian = groupMessages(ru);
const english = groupMessages(en);

describe('словари интерфейса', () => {
  it('содержат одинаковые ключи переводов', () => {
    expect([...english.keys()].sort()).toEqual([...russian.keys()].sort());
  });

  it('используют одинаковые параметры во всех вариантах сообщения', () => {
    for (const [key, forms] of russian) {
      const expected = parameters(forms.values().next().value ?? '');

      for (const message of [...forms.values(), ...(english.get(key)?.values() ?? [])]) {
        expect(parameters(message), key).toEqual(expected);
      }
    }
  });

  it.each([
    ['ru', russian],
    ['en', english],
  ] as const)('содержат все необходимые формы множественного числа для %s', (locale, messages) => {
    const pluralCategories = new Intl.PluralRules(locale).resolvedOptions().pluralCategories;

    for (const [key, forms] of messages) {
      const isPlural = !russian.get(key)?.has('default') || !english.get(key)?.has('default');
      if (!isPlural) continue;

      expect([...forms.keys()], key).toEqual(expect.arrayContaining(pluralCategories));
    }
  });
});
