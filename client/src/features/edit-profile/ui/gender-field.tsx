import { useTranslation } from 'react-i18next';

import { type Gender, GENDERS } from '@/entities/profile';
import { getFieldErrorProps } from '@/shared/ui/form-field';

const options = [...GENDERS, ''] as const;

interface GenderFieldProps {
  gender: Gender | null;
  invalid: boolean;
  errorId: string;
}

export const GenderField = ({ gender, invalid, errorId }: GenderFieldProps) => {
  const { t } = useTranslation('profile');

  return (
    <fieldset
      role="radiogroup"
      {...getFieldErrorProps({ invalid, errorId })}
      className="group min-w-0"
    >
      <legend className="mb-2 font-bold">{t('gender')}</legend>

      <div className="flex flex-wrap gap-2">
        {options.map((value) => (
          <label key={value} className="flex-auto">
            <input
              type="radio"
              name="gender"
              value={value}
              defaultChecked={(gender ?? '') === value}
              className="peer sr-only"
            />
            <span className="flex h-12 cursor-pointer items-center justify-center rounded-md border border-stone-400 peer-checked-orange bg-white px-2 text-sm font-bold whitespace-nowrap text-stone-600 peer-focus-ring transition-colors duration-150 group-aria-invalid:border-red-600 peer-checked:border-transparent group-aria-invalid:peer-checked:border-red-600 peer-not-checked:hover:border-stone-600 sm:text-base">
              {value ? t(`genderOptions.${value}`) : t('genderUnspecified')}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
};
