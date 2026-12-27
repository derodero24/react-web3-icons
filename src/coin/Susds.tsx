import { createIcon } from '../utils';

// Source: https://app.sky.money/tokens/susds.svg (official Sky app token icon; the same file family as icons/coin/usds.json's usds.svg)
// Colored: the official susds.svg unchanged (a #FFEF79 to #00C2A1 radial-gradient disc under the white S), with its gradient id renamed; placed on the 64 grid as a container. Like USDS, Sky publishes sUSDS only as this disc, so the disc is the base icon and there is no separate Circle variant
// Mono: the disc in currentColor with the S of the same path knocked out (one evenodd path)
/** Susds coin icon (colored). */
export const Susds = /* @__PURE__ */ createIcon(
  'Susds',
  '0 0 64 64',
  (_props, _id) => (
    <g transform="translate(.01 -.13)scale(.18489)">
      <circle cx="173" cy="173.73" r="173" fill={`url(#${_id}-susds-a)`} />
      <path
        fill="white"
        d="M106.84 219.2H82.22c2 38.44 34.16 71.86 91.19 71.86 56.77 0 92.95-31.15 92.95-71.35 0-76.37-115.31-72.1-115.31-116.31 0-12.31 9.3-26.88 30.9-26.88 24.12 0 52.5 18.84 54.51 42.96h24.37c-2.51-38.94-40.44-66.07-88.68-66.07-49.99 0-87.67 29.14-87.67 70.34 0 78.63 115.3 68.33 115.3 116.81 0 15.07-9.29 27.64-32.65 27.64-29.14 0-58.53-20.35-60.3-49m20.6-110.02c0 59.79 114.3 47.98 114.3 111.79 0 19.09-12.56 35.92-27.63 40.2 5.27-5.03 9.3-16.09 9.3-26.64 0-59.03-114.56-51-114.56-111.54 0-20.35 13.06-36.68 29.39-41.7-6.28 7.54-10.8 17.33-10.8 27.88"
      />
      <defs>
        <radialGradient
          id={`${_id}-susds-a`}
          cx="0"
          cy="0"
          r="1"
          gradientTransform="rotate(-90 356.31 183.31)scale(538.897)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFEF79" />
          <stop offset="1" stopColor="#00C2A1" />
        </radialGradient>
      </defs>
    </g>
  ),
  { fill: 'none', ids: true },
);

/** Susds coin icon (monochrome). */
export const SusdsMono = /* @__PURE__ */ createIcon(
  'SusdsMono',
  '0 0 64 64',
  () => (
    <path
      fillRule="evenodd"
      d="M.01 32A31.99 31.99 0 1 0 64 32a31.99 31.99 0 1 0-64 0m19.76 8.4h-4.55c.37 7.11 6.31 13.29 16.86 13.29 10.5 0 17.18-5.76 17.18-13.2 0-14.11-21.32-13.32-21.32-21.5 0-2.27 1.72-4.97 5.71-4.97 4.46 0 9.71 3.49 10.08 7.95h4.5c-.46-7.2-7.47-12.22-16.39-12.22-9.24 0-16.2 5.39-16.2 13 0 14.54 21.31 12.64 21.31 21.6 0 2.79-1.72 5.11-6.04 5.11-5.38 0-10.82-3.76-11.14-9.06m3.8-20.34c0 11.05 21.14 8.87 21.14 20.67 0 3.53-2.32 6.64-5.11 7.43.97-.93 1.72-2.97 1.72-4.92 0-10.92-21.18-9.43-21.18-20.63 0-3.76 2.41-6.78 5.43-7.7-1.16 1.39-2 3.2-2 5.15"
    />
  ),
  { fill: 'currentColor' },
);
