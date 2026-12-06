import type { IconName } from './items';

const PATHS: Record<IconName, string> = {
  home: 'M4 11 12 4l8 7M6 10v10h12V10',
  explore: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM15.5 8.5l-2 5-5 2 2-5 5-2Z',
  alerts: 'M6 16v-5a6 6 0 1 1 12 0v5l2 2H4ZM10 21h4',
  profile: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4 21c0-4 3.5-6 8-6s8 2 8 6',
};

export default function NavIcon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
