import { createIcon } from '../utils';

// Source: https://tusd.io/imgs/tusd_logo.svg (official site logo)
// Colored: the official tusd_logo.svg of tusd.io unchanged (the white T on a #1A5AFF disc drawn as a 40x40 rect with rx 20); it matches the token image on CoinGecko (checked 2026-12-27)
// Mono: the disc in currentColor with the T knocked out (evenodd)
/** Tusd coin icon (colored). */
export const Tusd = /* @__PURE__ */ createIcon(
  'Tusd',
  '0 0 64 64',
  () => (
    <g transform="scale(1.6)">
      <rect width="40" height="40" fill="#1A5AFF" rx="20" />
      <path
        fill="white"
        fillRule="evenodd"
        d="M10 11h6.67A6.67 6.67 0 0 1 10 17.67zm6.67 6.67A6.67 6.67 0 0 1 23.33 11H30v6.67h-6.67V31h-6.66z"
      />
    </g>
  ),
  { fill: 'none' },
);

/** Tusd coin icon (monochrome). */
export const TusdMono = /* @__PURE__ */ createIcon(
  'TusdMono',
  '0 0 64 64',
  () => (
    <path
      fillRule="evenodd"
      d="M0 32a32 32 0 1 0 64 0 32 32 0 1 0-64 0m16-14.4h10.67A10.67 10.67 0 0 1 16 28.27zm10.67 10.67A10.67 10.67 0 0 1 37.33 17.6H48v10.67H37.33V49.6H26.67z"
    />
  ),
  { fill: 'currentColor' },
);
