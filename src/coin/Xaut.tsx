import { createIcon } from '../utils';

// Source: https://tether.to/files/logos.zip (Tether's official logo kit: logoMarkGold.svg)
// Colored: logoMarkGold.svg from Tether's logo kit unchanged (the Tether diamond with the T knocked out, #D3B25B, one evenodd path), placed on the 64 grid; it matches the XAUt token image on CoinGecko (checked 2026-12-27)
// Mono: the same path in currentColor
/** Xaut coin icon (colored). */
export const Xaut = /* @__PURE__ */ createIcon(
  'Xaut',
  '0 0 64 64',
  () => (
    <path
      fillRule="evenodd"
      d="M16.2 9.61h32.24c.77 0 1.48.4 1.86 1.05l9.4 15.83c.48.82.34 1.86-.36 2.53L33.5 53.8c-.83.8-2.18.8-3.02 0L4.65 29.05a2 2 0 0 1-.33-2.57L14.37 10.6a2.2 2.2 0 0 1 1.82-1m28.09 7.07v4.45h-9.19v3.07c6.45.33 11.3 1.69 11.33 3.3v3.38c-.04 1.63-4.88 2.98-11.33 3.3v7.56H29V34.2c-6.45-.33-11.29-1.68-11.32-3.3v-3.4c.03-1.63 4.87-2.98 11.32-3.3v-3.08h-9.18v-4.45zm-12.24 15.2c6.89 0 12.64-1.15 14.05-2.67-1.2-1.3-5.52-2.32-11-2.6v3.23q-1.47.08-3.05.08T29 29.83V26.6c-5.48.28-9.8 1.3-11 2.6 1.41 1.52 7.17 2.67 14.05 2.67"
    />
  ),
  { fill: '#D3B25B' },
);

/** Xaut coin icon (monochrome). */
export const XautMono = /* @__PURE__ */ createIcon(
  'XautMono',
  '0 0 64 64',
  () => (
    <path
      fillRule="evenodd"
      d="M16.2 9.61h32.24c.77 0 1.48.4 1.86 1.05l9.4 15.83c.48.82.34 1.86-.36 2.53L33.5 53.8c-.83.8-2.18.8-3.02 0L4.65 29.05a2 2 0 0 1-.33-2.57L14.37 10.6a2.2 2.2 0 0 1 1.82-1m28.09 7.07v4.45h-9.19v3.07c6.45.33 11.3 1.69 11.33 3.3v3.38c-.04 1.63-4.88 2.98-11.33 3.3v7.56H29V34.2c-6.45-.33-11.29-1.68-11.32-3.3v-3.4c.03-1.63 4.87-2.98 11.32-3.3v-3.08h-9.18v-4.45zm-12.24 15.2c6.89 0 12.64-1.15 14.05-2.67-1.2-1.3-5.52-2.32-11-2.6v3.23q-1.47.08-3.05.08T29 29.83V26.6c-5.48.28-9.8 1.3-11 2.6 1.41 1.52 7.17 2.67 14.05 2.67"
    />
  ),
  { fill: 'currentColor' },
);
