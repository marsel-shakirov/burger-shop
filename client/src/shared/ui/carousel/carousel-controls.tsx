import type { HTMLAttributes } from 'react';
import { useTranslation } from 'react-i18next';

import { cn } from '@/shared/lib';
import { ArrowIcon, PauseIcon, PlayIcon } from '@/shared/ui/icon';

const controlButtonClass =
  'flex size-9 items-center cursor-pointer justify-center rounded-full bg-white text-stone-600 shadow-(--shadow-sm) transition-colors hover:text-stone-900 focus-ring';

interface CarouselControlsProps {
  slidesCount: number;
  activeIndex: number;
  isPlaying: boolean;
  onTogglePlaying: () => void;
  onSelect: (index: number) => void;
  onPrevious: () => void;
  onNext: () => void;
  hoverHandlers: HTMLAttributes<HTMLDivElement>;
}

export const CarouselControls = ({
  slidesCount,
  activeIndex,
  isPlaying,
  onTogglePlaying,
  onSelect,
  onPrevious,
  onNext,
  hoverHandlers,
}: CarouselControlsProps) => {
  const { t } = useTranslation('carousel');

  return (
    <div className="flex items-center justify-between gap-x-4">
      <div className="flex items-center" {...hoverHandlers}>
        {Array.from({ length: slidesCount }, (_, index) => (
          <button
            key={index}
            type="button"
            aria-label={t('showSlide', { number: index + 1 })}
            aria-current={index === activeIndex}
            onClick={() => onSelect(index)}
            className="group grid size-6 shrink-0 cursor-pointer place-items-center focus-ring"
          >
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-stone-300 transition-[width,background-color] duration-300 group-hover:bg-stone-400 group-aria-[current=true]:w-6 group-aria-[current=true]:bg-orange-600"
            />
          </button>
        ))}
      </div>

      <div className="flex items-center gap-x-2" {...hoverHandlers}>
        <button
          type="button"
          aria-label={isPlaying ? t('pauseAutoplay') : t('startAutoplay')}
          onClick={onTogglePlaying}
          className={controlButtonClass}
        >
          {isPlaying ? <PauseIcon className="size-3" /> : <PlayIcon className="size-3" />}
        </button>
        <button
          type="button"
          aria-label={t('previousSlide')}
          onClick={onPrevious}
          className={cn(controlButtonClass, 'hidden sm:flex')}
        >
          <ArrowIcon className="size-3.5" />
        </button>
        <button
          type="button"
          aria-label={t('nextSlide')}
          onClick={onNext}
          className={cn(controlButtonClass, 'hidden sm:flex')}
        >
          <ArrowIcon className="size-3.5 rotate-180" />
        </button>
      </div>
    </div>
  );
};
