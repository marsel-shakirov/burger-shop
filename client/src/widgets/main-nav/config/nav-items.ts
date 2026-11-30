import type { ComponentType, SVGProps } from 'react';

import { routes } from '@/shared/config';
import { CartIcon, HeartIcon, MenuIcon, ProfileIcon } from '@/shared/ui/icon';

export interface NavItem {
  to: (typeof routes)[keyof typeof routes];
  labelKey: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}

export const navItems = [
  { to: routes.home, labelKey: 'menu:title', Icon: MenuIcon },
  { to: routes.favorites, labelKey: 'favorite:title', Icon: HeartIcon },
  { to: routes.cart, labelKey: 'cart:title', Icon: CartIcon },
  { to: routes.profile, labelKey: 'profile:title', Icon: ProfileIcon },
] as const satisfies readonly NavItem[];
