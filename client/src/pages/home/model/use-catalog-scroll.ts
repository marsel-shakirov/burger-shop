import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { useLocation } from 'react-router';

import { CATALOG_SCROLL_STATE } from '@/entities/menu';
import { getPrefersReducedMotion } from '@/shared/lib';

import {
  findActiveSection,
  getCatalogSectionId,
  getCatalogSections,
  getSavedSection,
  isFirstSection,
  isSameSection,
  resolveCatalogSection,
} from '../lib/catalog-section';
import type { CatalogMenuGroup, CatalogSection, CatalogSectionPosition } from './catalog.types';
import { useCatalogParams } from './use-catalog-params';
import { useProgrammaticScroll } from './use-programmatic-scroll';

const getScrollBehavior = (): ScrollBehavior => (getPrefersReducedMotion() ? 'instant' : 'smooth');

const getSectionElement = (section: CatalogSection) =>
  document.getElementById(getCatalogSectionId(section));

const getSectionPositions = (sections: CatalogSection[]): CatalogSectionPosition[] =>
  sections.flatMap((section) => {
    const element = getSectionElement(section);
    return element ? [{ section, top: element.getBoundingClientRect().top }] : [];
  });

const isScrolledToBottom = () =>
  window.scrollY > 0 &&
  window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;

const getVisibleSection = (sections: CatalogSection[], bar: HTMLElement | null) => {
  const line = (bar?.getBoundingClientRect().bottom ?? 0) + 1;
  return findActiveSection(getSectionPositions(sections), line, isScrolledToBottom());
};

export const useCatalogScroll = (groups: CatalogMenuGroup[] | undefined) => {
  const location = useLocation();
  const barRef = useRef<HTMLDivElement>(null);
  const hasInitialScrollRef = useRef(false);
  const [currentSection, setCurrentSection] = useState<CatalogSection>();
  const {
    menuSlug,
    categorySlug,
    selectMenu: saveMenu,
    selectCategory: saveCategory,
    clearSelection,
  } = useCatalogParams();

  const isLoaded = groups !== undefined;
  const sections = groups ? getCatalogSections(groups) : [];
  const savedSection = getSavedSection(sections, menuSlug, categorySlug);
  const activeSection = currentSection ?? savedSection;

  const saveSection = (section: CatalogSection) => {
    if (isFirstSection(sections, section)) clearSelection();
    else saveCategory(section);
  };

  const followVisibleSection = () => {
    const next = getVisibleSection(sections, barRef.current);
    setCurrentSection((prev) => (prev && next && isSameSection(prev, next) ? prev : next));
  };

  const saveVisibleSection = () => {
    const section = getVisibleSection(sections, barRef.current);
    if (!section || (savedSection && isSameSection(section, savedSection))) return;

    saveSection(section);
  };

  const { scrollTo } = useProgrammaticScroll({
    onUserScroll: followVisibleSection,
    onUserScrollEnd: saveVisibleSection,
  });

  const scrollToSection = (section: CatalogSection, behavior: ScrollBehavior) => {
    const element = getSectionElement(section);
    if (!element) return;

    const bar = barRef.current;
    const stickyTop = bar ? Number.parseFloat(window.getComputedStyle(bar).top) || 0 : 0;
    const offset = stickyTop + (bar?.offsetHeight ?? 0);
    scrollTo({ top: element.getBoundingClientRect().top + window.scrollY - offset, behavior });
  };

  const selectSection = (section: CatalogSection) => {
    setCurrentSection(section);
    scrollToSection(section, getScrollBehavior());
  };

  const selectMenu = (slug: string) => {
    const section = resolveCatalogSection(sections, slug);
    if (!section) return;

    if (isFirstSection(sections, section)) clearSelection();
    else saveMenu(slug);
    selectSection(section);
  };

  const selectCategory = (section: CatalogSection) => {
    saveSection(section);
    selectSection(section);
  };

  const scrollToLocationSection = useEffectEvent(() => {
    if (!isLoaded) return;
    const isInitial = !hasInitialScrollRef.current;
    hasInitialScrollRef.current = true;
    if (!isInitial && location.state !== CATALOG_SCROLL_STATE) return;

    const section = resolveCatalogSection(sections, menuSlug, categorySlug);
    if (!section) return;

    if (isInitial) scrollToSection(section, 'instant');
    else selectSection(section);
  });

  useEffect(() => {
    scrollToLocationSection();
  }, [isLoaded, location.key]);

  return { barRef, activeSection, selectMenu, selectCategory };
};
