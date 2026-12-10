export const Logo = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <path d="M14 22 L18 10 L25 20 H39 L46 10 L50 22 V44 a10 10 0 0 1 -10 10 H24 a10 10 0 0 1 -10 -10 Z" fill="var(--pink)" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M50 28 h3 a6 6 0 0 1 0 12 h-3" fill="none" stroke="currentColor" strokeWidth="3.5" />
    <circle cx="25" cy="33" r="2.8" fill="currentColor" />
    <circle cx="39" cy="33" r="2.8" fill="currentColor" />
    <path d="M29.5 39 q2.5 2.5 5 0" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);
