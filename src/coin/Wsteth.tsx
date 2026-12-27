import { createIcon } from '../utils';

// Source: https://lido.fi/static/LIDO_press_kit.zip (official press kit: Lido/Tokens/wstETH/wstETH.svg)
// Source: https://docs.lido.fi/deployed-contracts/ (Lido's deployed contracts; checked 2026-12-27)
// Colored: the official wstETH token file unchanged (the white faceted drop, in opacity tiers 1 / 0.6 / 0.2, on a #00A3FF disc drawn as an 80x80 rect with rx 40); its clip-path is the same disc and clips nothing, so it is left out. Lido publishes wstETH only on this disc (a white drop has no stand-alone form), so the disc is the base icon and there is no separate Circle variant
// Mono: the disc in currentColor with the drop knocked out (fill-rule=evenodd); each facet drawn at an opacity tier below 1 is filled back at the complement (0.6 -> 0.4, 0.2 -> 0.8), so the facets read as in the coloured token
// Addresses: the Ethereum wstETH contract. The bridged wstETH tokens on L2s are left out for now
/** Wsteth coin icon (colored). */
export const Wsteth = /* @__PURE__ */ createIcon(
  'Wsteth',
  '0 0 64 64',
  () => (
    <g transform="scale(.8)">
      <rect width="80" height="80" fill="#00A3FF" rx="40" />
      <path
        fill="white"
        d="m54.77 35.94.4.62c4.55 6.98 3.53 16.1-2.44 21.96-3.51 3.44-8.12 5.16-12.72 5.16z"
        opacity=".6"
      />
      <path fill="white" d="m40 44.37 14.77-8.43L40 63.68z" opacity=".2" />
      <path
        fill="white"
        d="m25.23 35.94-.4.62c-4.55 6.98-3.53 16.1 2.44 21.96 3.51 3.44 8.12 5.16 12.72 5.16z"
      />
      <path
        fill="white"
        d="m39.99 44.37-14.76-8.43 14.76 27.74z"
        opacity=".6"
      />
      <path fill="white" d="M40.01 25.54v14.54l12.72-7.26z" opacity=".2" />
      <path fill="white" d="m40 25.54-12.7 7.28L40 40.08z" opacity=".6" />
      <path fill="white" d="M40 13.31 27.3 32.82l12.7-7.3z" />
      <path fill="white" d="m40.01 25.52 12.73 7.3L40 13.3z" opacity=".6" />
    </g>
  ),
  { fill: 'none' },
);

/** Wsteth coin icon (monochrome). */
export const WstethMono = /* @__PURE__ */ createIcon(
  'WstethMono',
  '0 0 64 64',
  () => (
    <>
      <path
        fillRule="evenodd"
        d="M0 32a32 32 0 1 0 64 0 32 32 0 1 0-64 0m32-21.36 10.2 15.62-10.2 5.8-10.18-5.8ZM20.19 28.75 32 35.5l11.82-6.75.32.5c3.64 5.58 2.82 12.88-1.96 17.57-2.8 2.75-6.5 4.12-10.18 4.12s-7.38-1.37-10.18-4.12c-4.78-4.68-5.6-11.99-1.96-17.57Z"
      />
      <path
        d="m43.82 28.75.32.5c3.64 5.58 2.82 12.88-1.96 17.57-2.8 2.75-6.5 4.12-10.17 4.12z"
        opacity=".4"
      />
      <path d="m32 35.5 11.82-6.75L32 50.95z" opacity=".8" />
      <path d="m32 35.5-11.82-6.75L32 50.95z" opacity=".4" />
      <path d="M32 20.43v11.63l10.18-5.8z" opacity=".8" />
      <path d="m32 20.43-10.16 5.83L32 32.06z" opacity=".4" />
      <path d="m32 20.42 10.2 5.84L32 10.64z" opacity=".4" />
    </>
  ),
  { fill: 'currentColor' },
);
