// A disc with an arch and a lemon dot. White on blue, or blue on white. Size comes from the parent.
export default function Logo({ isDark = false }: { isDark?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
      <circle cx="50" cy="50" r="50" fill={isDark ? 'oklch(0.5 0.24 265)' : 'white'} />
      <path
        d="M33 68V47a17 17 0 0 1 34 0v21"
        fill="none"
        stroke={isDark ? 'white' : 'oklch(0.5 0.24 265)'}
        strokeWidth="10"
        strokeLinecap="round"
      />
      <circle cx="67" cy="73" r="7" fill="oklch(0.93 0.17 100)" />
    </svg>
  );
}
