export type IconName = 'home' | 'search' | 'heart' | 'user' | 'sliders';

export const MENU_ITEMS: readonly { icon: IconName; label: string }[] = [
  { icon: 'home', label: 'Home' },
  { icon: 'search', label: 'Search' },
  { icon: 'heart', label: 'Favorites' },
  { icon: 'user', label: 'Profile' },
  { icon: 'sliders', label: 'Settings' },
];
