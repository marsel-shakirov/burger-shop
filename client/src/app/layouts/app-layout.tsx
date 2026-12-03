import { useLayoutEffect, useRef } from 'react';
import { Outlet } from 'react-router';

import { useRememberSearch } from '@/shared/lib';
import { Header } from '@/widgets/header';
import { MainNav } from '@/widgets/main-nav';
import { ProductModal } from '@/widgets/product-modal';

export const AppLayout = () => {
  const layoutRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useRememberSearch();

  useLayoutEffect(() => {
    const layout = layoutRef.current;
    const header = headerRef.current;
    if (!layout || !header) return;

    const updateStickyOffset = () => {
      layout.style.setProperty('--sticky-bar-top', `${header.getBoundingClientRect().height}px`);
    };

    updateStickyOffset();

    const observer = new ResizeObserver(updateStickyOffset);
    observer.observe(header, { box: 'border-box' });
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={layoutRef}
      className="flex min-h-dvh flex-col bg-stone-100 pb-[calc(var(--spacing-bottom-nav)+env(safe-area-inset-bottom))] xs:pb-0"
    >
      <Header ref={headerRef} navigation={<MainNav variant="header" />} />
      <Outlet />
      <MainNav variant="bottom" />
      <ProductModal />
    </div>
  );
};
