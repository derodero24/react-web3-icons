import { createIcon } from '../utils';

// Source: https://lido.fi/static/LIDO_press_kit.zip (official press kit: Lido/Tokens/stETH/stETH.svg)
// Source: https://docs.lido.fi/deployed-contracts/ (Lido's deployed contracts; checked 2026-12-27)
// Circle: the official stETH token file unchanged (the faceted #00A3FF drop, in opacity tiers 1 / 0.6 / 0.2, on a white disc drawn as an 80x80 rect with rx 40); its clip-path is the same disc and clips nothing, so it is left out
// Default: the same file without its white disc, i.e. the faceted drop that was Lido's logomark before the 2026 kite mark (see icons/defi/lido.json) and that the stETH token keeps
// Mono: the drop paths of the token file in currentColor with their own opacity tiers, which carry the facets
// CircleMono: the disc in currentColor with the drop knocked out (fill-rule=evenodd); each facet drawn at an opacity tier below 1 is filled back at the complement (0.6 -> 0.4, 0.2 -> 0.8), so the facets read as in the coloured token
// Addresses: the Ethereum stETH contract. Lido's L2 deployments (bridged stETH and wstETH) are left out for now
/** Steth coin icon (colored). */
export const Steth = /* @__PURE__ */ createIcon(
  'Steth',
  '0 0 64 64',
  () => (
    <>
      <path
        fill="#00A3FF"
        d="m48.54 29.17.44.69c5.1 7.75 3.96 17.9-2.73 24.4C42.32 58.08 37.15 60 32 60z"
        opacity=".6"
      />
      <path fill="#00A3FF" d="m32 38.54 16.54-9.37L32 60z" opacity=".2" />
      <path
        fill="#00A3FF"
        d="m15.47 29.17-.45.69c-5.1 7.75-3.95 17.9 2.73 24.4C21.68 58.08 26.85 60 32 60z"
      />
      <path fill="#00A3FF" d="m31.99 38.54-16.52-9.37L31.99 60z" opacity=".6" />
      <path fill="#00A3FF" d="M32.01 17.62v16.15l14.24-8.07z" opacity=".2" />
      <path fill="#00A3FF" d="M32 17.62 17.78 25.7 32 33.76z" opacity=".6" />
      <path fill="#00A3FF" d="M32 4.03 17.78 25.7 32 17.6z" />
      <path fill="#00A3FF" d="m32.01 17.6 14.25 8.1L32 4.02z" opacity=".6" />
    </>
  ),
  { fill: 'none' },
);

/** Steth coin icon (monochrome). */
export const StethMono = /* @__PURE__ */ createIcon(
  'StethMono',
  '0 0 64 64',
  () => (
    <>
      <path
        d="m48.54 29.17.44.69c5.1 7.75 3.96 17.9-2.73 24.4C42.32 58.08 37.15 60 32 60z"
        opacity=".6"
      />
      <path d="m32 38.54 16.54-9.37L32 60z" opacity=".2" />
      <path d="m15.47 29.17-.45.69c-5.1 7.75-3.95 17.9 2.73 24.4C21.68 58.08 26.85 60 32 60z" />
      <path d="m31.99 38.54-16.52-9.37L31.99 60z" opacity=".6" />
      <path d="M32.01 17.62v16.15l14.24-8.07z" opacity=".2" />
      <path d="M32 17.62 17.78 25.7 32 33.76z" opacity=".6" />
      <path d="M32 4.03 17.78 25.7 32 17.6z" />
      <path d="m32.01 17.6 14.25 8.1L32 4.02z" opacity=".6" />
    </>
  ),
  { fill: 'currentColor' },
);

/** Steth Circle coin icon (colored). */
export const StethCircle = /* @__PURE__ */ createIcon(
  'StethCircle',
  '0 0 64 64',
  () => (
    <g transform="scale(.8)">
      <rect width="80" height="80" fill="white" rx="40" />
      <path
        fill="#00A3FF"
        d="m54.77 35.47.4.61c4.55 6.93 3.53 15.99-2.44 21.8C49.22 61.29 44.6 63 40 63z"
        opacity=".6"
      />
      <path fill="#00A3FF" d="m40 43.84 14.77-8.37L40 63z" opacity=".2" />
      <path
        fill="#00A3FF"
        d="m25.23 35.47-.4.61c-4.55 6.93-3.53 15.99 2.44 21.8C30.78 61.29 35.4 63 40 63z"
      />
      <path fill="#00A3FF" d="m39.99 43.84-14.76-8.37L39.99 63z" opacity=".6" />
      <path fill="#00A3FF" d="M40.01 25.15v14.43l12.72-7.21z" opacity=".2" />
      <path fill="#00A3FF" d="m40 25.15-12.7 7.22 12.7 7.2z" opacity=".6" />
      <path fill="#00A3FF" d="M40 13.01 27.3 32.37 40 25.13z" />
      <path fill="#00A3FF" d="m40.01 25.13 12.73 7.24L40 13z" opacity=".6" />
    </g>
  ),
  { fill: 'none' },
);

/** Steth Circle coin icon (monochrome). */
export const StethCircleMono = /* @__PURE__ */ createIcon(
  'StethCircleMono',
  '0 0 64 64',
  () => (
    <>
      <path
        fillRule="evenodd"
        d="M0 32a32 32 0 1 0 64 0 32 32 0 1 0-64 0m32-21.6 10.2 15.5L32 31.66 21.83 25.9ZM20.2 28.38 32 35.07l11.81-6.7.33.5c3.63 5.53 2.82 12.78-1.96 17.43-2.8 2.73-6.49 4.1-10.18 4.1s-7.37-1.37-10.18-4.1c-4.78-4.65-5.6-11.9-1.96-17.43Z"
      />
      <path
        d="m43.81 28.38.33.49c3.63 5.53 2.82 12.78-1.96 17.43-2.8 2.73-6.49 4.1-10.17 4.1z"
        opacity=".4"
      />
      <path d="m32 35.07 11.81-6.7-11.8 22.03z" opacity=".8" />
      <path d="m31.99 35.07-11.8-6.7 11.8 22.03z" opacity=".4" />
      <path d="M32 20.12v11.54l10.18-5.77z" opacity=".8" />
      <path d="m32 20.12-10.17 5.77L32 31.66z" opacity=".4" />
      <path d="m32 20.1 10.19 5.8L32 10.4z" opacity=".4" />
    </>
  ),
  { fill: 'currentColor' },
);
