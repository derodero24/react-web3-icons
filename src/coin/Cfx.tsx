import { createIcon } from '../utils';

// Source: https://github.com/Conflux-Chain/design-resource-lab/blob/HEAD/1.%20CFX%20TOKEN%20SYMBOL/TokenSymbol.svg (Conflux's official design resources: CFX token symbol)
// Colored: the official TokenSymbol.svg (the white Conflux mark on a #2E3EC1 to #0FDC77 linear-gradient disc), paths unchanged; the file paints a full-viewBox gradient rect through an ellipse clip-path (rx 109.74, ry 110.38), drawn here as that ellipse with the same gradient, and its gradient id is renamed. Placed on the 64 grid as a container. Conflux publishes the token only as this disc, so the disc is the base icon
// Mono: the ellipse in currentColor with the mark knocked out (evenodd)
/** Cfx coin icon (colored). */
export const Cfx = /* @__PURE__ */ createIcon(
  'Cfx',
  '0 0 64 64',
  (_props, _id) => (
    <g transform="translate(-7.47 -7.12)scale(.28976)">
      <defs>
        <linearGradient
          id={`${_id}-cfx-a`}
          x1="43.14"
          x2="229.05"
          y1="-24.91"
          y2="297.09"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#fff" />
          <stop offset="0" stopColor="#2e3ec1" />
          <stop offset=".09" stopColor="#2b4cba" />
          <stop offset=".72" stopColor="#17b38a" />
          <stop offset="1" stopColor="#0fdc77" />
        </linearGradient>
      </defs>
      <ellipse
        cx="136.18"
        cy="134.97"
        fill={`url(#${_id}-cfx-a)`}
        rx="109.74"
        ry="110.38"
      />
      <path
        fill="#fff"
        d="m178.94 116.55-42.37 42.82-23.58-23.83 42.37-42.82-18.84-19-61.42 62.07 61.25 61.89 61.41-62.06Z"
      />
    </g>
  ),
  { fill: 'none', ids: true },
);

/** Cfx coin icon (monochrome). */
export const CfxMono = /* @__PURE__ */ createIcon(
  'CfxMono',
  '0 0 64 64',
  () => (
    <g fillRule="evenodd">
      <path d="M.19 31.99a31.8 31.98 0 1 0 63.6 0 31.8 31.98 0 1 0-63.6 0m44.19-5.34L32.1 39.06l-6.83-6.9 12.27-12.41-5.46-5.5-17.8 17.98 17.76 17.93 17.79-17.98Z" />
    </g>
  ),
  { fill: 'currentColor' },
);
