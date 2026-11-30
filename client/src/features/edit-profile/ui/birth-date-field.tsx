import { useId } from 'react';
import { useTranslation } from 'react-i18next';

import { getFieldErrorProps } from '@/shared/ui/form-field';
import { ArrowIcon } from '@/shared/ui/icon';
import { TextInput } from '@/shared/ui/text-input';

import { splitBirthDate } from '../lib/split-birth-date';

interface BirthDateFieldProps {
  birthDate: string | null;
  invalid: boolean;
  errorId: string;
}

export const BirthDateField = ({ birthDate, invalid, errorId }: BirthDateFieldProps) => {
  const { t } = useTranslation('profile');

  const dayId = useId();
  const monthId = useId();
  const yearId = useId();
  const { day, month, year } = splitBirthDate(birthDate);
  const errorProps = getFieldErrorProps({ invalid, errorId });

  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 font-bold">{t('birthDate')}</legend>

      <div className="grid grid-cols-[4.5rem_minmax(0,1fr)_5.5rem] gap-2">
        <label htmlFor={dayId} className="sr-only">
          {t('day')}
        </label>
        <TextInput
          id={dayId}
          name="birthDay"
          defaultValue={day}
          inputMode="numeric"
          autoComplete="bday-day"
          maxLength={2}
          placeholder={t('dayPlaceholder')}
          {...errorProps}
          className="tabular-nums"
        />

        <label htmlFor={monthId} className="sr-only">
          {t('month')}
        </label>
        <div className="relative">
          <select
            id={monthId}
            name="birthMonth"
            defaultValue={month}
            autoComplete="bday-month"
            {...errorProps}
            className="h-12 w-full cursor-pointer appearance-none rounded-md border border-stone-400 bg-white pr-9 pl-4 text-base text-stone-900 focus-ring transition-colors duration-150 hover:border-stone-600 has-[option[value='']:checked]:text-stone-400 aria-invalid:border-red-600 [&>option]:text-stone-900"
          >
            <option value="">{t('monthPlaceholder')}</option>
            {t('months', { returnObjects: true }).map((monthName, index) => (
              <option key={monthName} value={index + 1}>
                {monthName}
              </option>
            ))}
          </select>
          <ArrowIcon className="pointer-events-none absolute top-1/2 right-4 size-3 -translate-y-1/2 -rotate-90 text-stone-500" />
        </div>

        <label htmlFor={yearId} className="sr-only">
          {t('year')}
        </label>
        <TextInput
          id={yearId}
          name="birthYear"
          defaultValue={year}
          inputMode="numeric"
          autoComplete="bday-year"
          maxLength={4}
          placeholder={t('yearPlaceholder')}
          {...errorProps}
          className="tabular-nums"
        />
      </div>
    </fieldset>
  );
};
