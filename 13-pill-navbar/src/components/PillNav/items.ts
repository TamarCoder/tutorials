export type IconName = 'home' | 'explore' | 'alerts' | 'profile';

export const NAV_ITEMS: readonly { icon: IconName; label: string }[] = [
  { icon: 'home', label: 'Home' },
  { icon: 'explore', label: 'Explore' },
  { icon: 'alerts', label: 'Alerts' },
  { icon: 'profile', label: 'Profile' },
];
