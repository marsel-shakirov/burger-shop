import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { copyText } from '@/shared/lib';

type CopyStatus = 'idle' | 'copied' | 'failed';

const COPY_LABEL = {
  idle: 'copyCode',
  copied: 'codeCopied',
  failed: 'copyManually',
} as const satisfies Record<CopyStatus, string>;

interface CopyPromoCodeButtonProps {
  code: string;
}

export const CopyPromoCodeButton = ({ code }: CopyPromoCodeButtonProps) => {
  const { t } = useTranslation('promo');

  const [status, setStatus] = useState<CopyStatus>('idle');

  const copyCode = async () => {
    setStatus((await copyText(code)) ? 'copied' : 'failed');
  };

  return (
    <button
      type="button"
      onClick={() => void copyCode()}
      data-copied={status === 'copied' || undefined}
      className="rounded-full bg-stone-900 px-3.5 py-2.5 text-sm leading-none font-bold whitespace-nowrap text-paper focus-ring transition-colors hover:bg-stone-700 data-copied:bg-lime-800"
    >
      {t(COPY_LABEL[status])}
    </button>
  );
};
