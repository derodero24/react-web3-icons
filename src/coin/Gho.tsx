import { createIcon } from '../utils';

// Source: https://github.com/aave/interface/blob/main/public/icons/tokens/gho.svg (the GHO token icon of the official Aave app)
// Colored: the GHO token icon of the Aave app (#28D358 disc under the white G with two eyes), paths unchanged with the class styles inlined; placed on the 64 grid as a container. The app shows GHO only on this disc, so the disc is the base icon and there is no separate Circle variant
// Mono: the disc in currentColor with the G and the eyes knocked out (evenodd). The disc takes the r=150.426 of the G's tail, which ends on the rim, so no sliver of the tail is left outside the disc
/** Gho coin icon (colored). */
export const Gho = /* @__PURE__ */ createIcon(
  'Gho',
  '0 0 64 64',
  () => (
    <g transform="scale(.21333)">
      <circle cx="150" cy="150" r="150" fill="#28D358" />
      <path
        fill="white"
        d="M94.84 130.42c0 13.49 10.93 24.42 24.42 24.42s24.42-10.93 24.42-24.42S132.75 106 119.26 106s-24.42 10.93-24.42 24.42m61.55 0c0 13.49 10.93 24.42 24.42 24.42s24.42-10.93 24.42-24.42S194.3 106 180.81 106s-24.42 10.93-24.42 24.42"
      />
      <path
        fill="white"
        d="M265.73 245.44v-83.23h-31.4c-6.35 41.98-40.98 72.56-84.33 72.56-47.9 0-86.17-37.33-86.17-86.14s38.27-86.84 86.18-86.84c41.76 0 76.18 28.91 84.34 68.65h31.4c-8.59-56.5-57.89-99.77-115.75-99.77-63.93 0-115.75 52.82-115.75 117.95S86.07 266.57 150 266.57c40.23 0 68.28-18.63 85.49-47.97q.63.16 1.22.33v53.48a150 150 0 0 0 29.02-26.98Z"
      />
    </g>
  ),
  { fill: 'none' },
);

/** Gho coin icon (monochrome). */
export const GhoMono = /* @__PURE__ */ createIcon(
  'GhoMono',
  '0 0 64 64',
  () => (
    <path
      fillRule="evenodd"
      d="M-.1 32a32.1 32.1 0 1 0 64.2 0A32.1 32.1 0 1 0-.1 32m20.33-4.18c0 2.88 2.33 5.21 5.21 5.21s5.21-2.33 5.21-5.2-2.33-5.22-5.2-5.22-5.22 2.34-5.22 5.21m13.13 0c0 2.88 2.33 5.21 5.21 5.21s5.21-2.33 5.21-5.2-2.33-5.22-5.2-5.22-5.22 2.34-5.22 5.21M56.7 52.36V34.6H50c-1.36 8.96-8.75 15.48-18 15.48-10.22 0-18.38-7.96-18.38-18.37S21.78 13.18 32 13.18c8.91 0 16.25 6.17 18 14.65h6.7C54.85 15.77 44.33 6.54 32 6.54c-13.64 0-24.7 11.27-24.7 25.17S18.37 56.87 32 56.87c8.58 0 14.57-3.98 18.24-10.24l.26.07v11.41a32 32 0 0 0 6.19-5.75Z"
    />
  ),
  { fill: 'currentColor' },
);
