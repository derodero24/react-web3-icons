import { createIcon } from '../utils';

// Source: https://static.asterdexstatic.com/cloud-futures/static/images/aster/favicon.svg (the favicon of asterdex.com)
// Colored: the official favicon.svg of asterdex.com (four #FFEDCE to #E6BC8B linear-gradient pieces around the four-pointed star on a #040405 disc), paths unchanged; its four identical gradients are merged into one and renamed, and its clip-path (the same disc) clips nothing, so it is left out. Placed on the 64 grid as a container. It matches the token image on CoinGecko (checked 2026-12-27)
// Mono: the disc in currentColor with the four pieces knocked out (evenodd)
/** Aster coin icon (colored). */
export const Aster = /* @__PURE__ */ createIcon(
  'Aster',
  '0 0 64 64',
  (_props, _id) => (
    <g transform="scale(2)">
      <defs>
        <linearGradient
          id={`${_id}-aster-a`}
          x1="16"
          x2="16"
          y1="-16.2"
          y2="37.92"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFEDCE" />
          <stop offset="1" stopColor="#E6BC8B" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="16" fill="#040405" />
      <path
        fill={`url(#${_id}-aster-a)`}
        d="m11.47 25.48.5-2.27A4.06 4.06 0 0 0 8 18.3H5.75c.71 3.17 2.86 5.8 5.72 7.18"
      />
      <path
        fill={`url(#${_id}-aster-a)`}
        d="M12.46 25.89q1.67.6 3.54.61c5.01 0 9.2-3.5 10.25-8.2h-6.86a6.56 6.56 0 0 0-6.41 5.17z"
      />
      <path
        fill={`url(#${_id}-aster-a)`}
        d="M26.43 17.25q.07-.62.07-1.25c0-5.51-4.24-10.03-9.64-10.47l-1.47 6.8a4.06 4.06 0 0 0 3.97 4.92z"
      />
      <path
        fill={`url(#${_id}-aster-a)`}
        d="M15.8 5.5C10.1 5.6 5.5 10.27 5.5 16q0 .63.07 1.25h2.39a6.56 6.56 0 0 0 6.41-5.18z"
      />
    </g>
  ),
  { fill: 'none', ids: true },
);

/** Aster coin icon (monochrome). */
export const AsterMono = /* @__PURE__ */ createIcon(
  'AsterMono',
  '0 0 64 64',
  () => (
    <path
      fillRule="evenodd"
      d="M0 32a32 32 0 1 0 64 0 32 32 0 1 0-64 0m22.94 18.96 1-4.54A8.12 8.12 0 0 0 16 36.6h-4.5c1.42 6.34 5.72 11.6 11.44 14.36m1.98.8Q28.26 52.98 32 53c10.02 0 18.4-7 20.5-16.4H38.78a13.1 13.1 0 0 0-12.82 10.34zM52.86 34.5Q53 33.26 53 32c0-11.02-8.48-20.06-19.28-20.94l-2.94 13.6a8.12 8.12 0 0 0 7.94 9.84zM31.6 11C20.2 11.2 11 20.54 11 32q0 1.26.14 2.5h4.78a13.1 13.1 0 0 0 12.82-10.36z"
    />
  ),
  { fill: 'currentColor' },
);
