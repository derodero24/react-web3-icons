import { createIcon } from '../utils';

// Source: https://www.virtuals.io/v2/logo.svg (the header logo of virtuals.io)
// Colored: the official logo.svg of virtuals.io (the #236D66 to #44BCC3 linear-gradient V with its dot), paths unchanged; its two identical gradients are merged into one and renamed. Placed on the 64 grid. It matches the token image on CoinGecko (checked 2026-12-27)
// Mono: the same paths in currentColor
/** Virtual coin icon (colored). */
export const Virtual = /* @__PURE__ */ createIcon(
  'Virtual',
  '0 0 64 64',
  (_props, _id) => (
    <g transform="translate(4 13.96)scale(2.25539)">
      <defs>
        <linearGradient
          id={`${_id}-virtual-a`}
          x1="26.99"
          x2="-.14"
          y1="16.7"
          y2="-.7"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#236D66" />
          <stop offset="1" stopColor="#44BCC3" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${_id}-virtual-a)`}
        fillRule="evenodd"
        d="M16.92 8.59c1.96-.69 3.82-1.86 5.23-3.13a.29.29 0 0 0-.36-.48 18 18 0 0 1-4.6 1.93 9 9 0 0 0-.04-1.83c-.18-1.36-.64-2.72-1.6-3.75-1.06-1.18-2.8-1.61-4.3-1.14-1.82.53-3.32 2.16-3.38 4.1-.07 2.56 2.3 4.65 4.73 4.88q.43.05.86.05c-.45.98-1.03 1.9-1.65 2.77-1.9-3.14-4.76-5.72-8.16-7.13q-1.2-.5-2.45-.78a9 9 0 0 0-.86-.14.3.3 0 0 0-.33.23.3.3 0 0 0 .18.36q2.86 1.41 5.16 3.63a20 20 0 0 1 4.56 6.7c.45 1.1 1.88 1.5 2.84.8q.22-.18.4-.38a18 18 0 0 0 2.26-3.05c.65-1.11 1.2-2.35 1.5-3.64m-4.25 4.99.02.05zm1.46-6.28q.23-.97.2-1.95c-.06-1.18-.52-2.84-1.92-2.87-1.2-.01-2.31 1.13-1.97 2.34.51 1.76 2.04 2.4 3.69 2.48"
      />
      <path
        fill={`url(#${_id}-virtual-a)`}
        d="M23.08 4.26c.13.58.32.94.87.87.48-.06.87-.54.87-1.02s-.4-.79-.87-.71c-.6.1-.97.4-.87.86"
      />
    </g>
  ),
  { fill: 'none', ids: true },
);

/** Virtual coin icon (monochrome). */
export const VirtualMono = /* @__PURE__ */ createIcon(
  'VirtualMono',
  '0 0 64 64',
  () => (
    <>
      <path
        fillRule="evenodd"
        d="M42.16 33.33c4.42-1.56 8.62-4.2 11.8-7.06a.67.67 0 0 0-.82-1.08 41 41 0 0 1-10.37 4.35 20 20 0 0 0-.09-4.13c-.4-3.06-1.44-6.13-3.6-8.45-2.4-2.66-6.32-3.63-9.7-2.57-4.11 1.2-7.5 4.87-7.63 9.24-.16 5.78 5.19 10.49 10.67 11q.97.12 1.94.12c-1.02 2.21-2.33 4.29-3.72 6.25-4.29-7.08-10.74-12.9-18.4-16.08q-2.71-1.13-5.53-1.76a20 20 0 0 0-1.94-.32.7.7 0 0 0-.75.52.7.7 0 0 0 .4.81q6.46 3.18 11.65 8.2a45 45 0 0 1 10.28 15.1c1.02 2.48 4.24 3.39 6.4 1.8q.5-.4.9-.85a41 41 0 0 0 5.1-6.88c1.47-2.5 2.71-5.3 3.39-8.2m-9.59 11.25.05.1zm3.3-14.17q.51-2.19.45-4.4c-.14-2.66-1.18-6.4-4.33-6.47-2.71-.02-5.21 2.55-4.45 5.28 1.15 3.97 4.6 5.41 8.33 5.6"
      />
      <path d="M56.05 23.56c.3 1.31.73 2.13 1.97 1.97 1.08-.14 1.96-1.22 1.96-2.3s-.9-1.79-1.96-1.6c-1.36.22-2.2.9-1.97 1.93" />
    </>
  ),
  { fill: 'currentColor' },
);
