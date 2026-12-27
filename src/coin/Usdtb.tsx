import { createIcon } from '../utils';

// Source: https://ethena.fi/shared/usdtb.svg (official site, the same path family as icons/coin/usde.json's usde.svg)
// Colored: the official usdtb.svg unchanged (a white disc with a #111111 rim line under a #FAFAFA to #E3E3E3 radial highlight at 0.7 opacity, a #F4F4F4 to #BEBEBE rim stroke, and the black side arcs and $), with its gradient ids renamed; placed on the 64 grid as a container
// Mono: the disc (out to the rim stroke) in currentColor with the four arcs and the $ of the same paths knocked out (evenodd), like UsdeMono; the highlight, the rim gradient and the thin rim line are shading and are dropped
/** Usdtb coin icon (colored). */
export const Usdtb = /* @__PURE__ */ createIcon(
  'Usdtb',
  '0 0 64 64',
  (_props, _id) => (
    <g transform="translate(-.03 -.03)scale(.16096)">
      <path
        fill="white"
        stroke="#111111"
        strokeWidth="7.05"
        d="M199 7.53c105.75 0 191.47 85.72 191.47 191.47S304.75 390.47 199 390.47 7.51 304.75 7.51 199 93.25 7.53 199 7.53Z"
      />
      <path
        fill={`url(#${_id}-usdtb-a)`}
        fillOpacity=".7"
        d="M199 4C91.3 4 4 91.3 4 199s87.3 195 195 195 195-87.3 195-195S306.7 4 199 4"
      />
      <path
        stroke={`url(#${_id}-usdtb-b)`}
        strokeWidth="7.14"
        d="M199 4C91.3 4 4 91.3 4 199s87.3 195 195 195 195-87.3 195-195S306.7 4 199 4Z"
      />
      <path
        fill="black"
        d="M53.7 231c12.23 56.82 57.02 101.54 113.89 113.66v15.3C102.42 347.41 51.05 296.12 38.39 231zm305.2 0c-12.64 65.02-63.88 116.26-128.9 128.9v-15.3c56.73-12.2 101.4-56.87 113.6-113.6zM230 39.38c65.12 12.66 116.41 64.03 128.96 129.2h-15.3C331.54 111.72 286.82 66.93 230 54.69zm-62.41 15.25c-56.96 12.14-101.8 56.99-113.95 113.95h-15.3C50.9 103.33 102.33 51.9 167.59 39.34z"
      />
      <path
        fill="black"
        d="M221.91 194.2q18.69 3.56 28.99 13.73 10.3 9.92 10.3 25.44v16.28q0 18.57-13.42 30.01-13.41 11.2-35.21 11.2h-5.03v25.94h-17.25v-25.94h-5.27q-14.37 0-25.4-6.36-11.02-6.62-17.24-18.32-6-11.96-6-27.47h17.26q0 15.77 8.62 25.7 8.87 9.66 23.24 9.66h26.59q14.12 0 22.76-6.62 8.62-6.86 8.62-17.8v-16.28q0-8.66-6.47-14.76-6.23-6.1-17.24-7.88l-43.13-7.63q-18.2-3.3-28.26-13.74-10.07-10.43-10.07-26.2v-13.73q0-18.57 12.94-29.51 13.17-11.2 34.74-11.2h4.3V82.79h17.26v25.95h5.5q20.37 0 32.83 13.22 12.45 12.98 12.45 34.34h-17.24q0-13.98-7.67-22.38t-20.36-8.4h-27.07q-13.65 0-21.8 6.62-8.15 6.36-8.15 17.3v13.73q0 8.91 6 15 6.21 6.12 17 8.15z"
      />
      <defs>
        <radialGradient
          id={`${_id}-usdtb-a`}
          cx="0"
          cy="0"
          r="1"
          gradientTransform="matrix(0 411.145 -289.405 0 199.42 60.95)"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset=".03" stopColor="#FAFAFA" />
          <stop offset="1" stopColor="#E3E3E3" />
        </radialGradient>
        <linearGradient
          id={`${_id}-usdtb-b`}
          x1="199"
          x2="199"
          y1=".32"
          y2="397.68"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#F4F4F4" />
          <stop offset="1" stopColor="#BEBEBE" />
        </linearGradient>
      </defs>
    </g>
  ),
  { fill: 'none', ids: true },
);

/** Usdtb coin icon (monochrome). */
export const UsdtbMono = /* @__PURE__ */ createIcon(
  'UsdtbMono',
  '0 0 64 64',
  () => (
    <path
      fillRule="evenodd"
      d="M.04 32a31.96 31.96 0 1 0 63.92 0A31.96 31.96 0 1 0 .04 32m8.57 5.15c1.97 9.15 9.18 16.34 18.33 18.3v2.46C16.45 55.89 8.2 47.63 6.14 37.15zm49.13 0C55.7 47.62 47.46 55.86 36.99 57.9v-2.46c9.13-1.97 16.32-9.16 18.29-18.29zM36.99 6.31c10.48 2.04 18.74 10.3 20.76 20.8h-2.47C53.33 17.94 46.14 10.73 37 8.76zM26.94 8.76C17.78 10.72 10.56 17.94 8.6 27.1H6.14c2.02-10.5 10.3-18.78 20.8-20.8zm8.75 22.46q3 .58 4.66 2.22 1.66 1.6 1.66 4.1v2.61q0 2.99-2.16 4.83-2.16 1.8-5.67 1.8h-.8v4.18H30.6v-4.18h-.85q-2.31 0-4.09-1.02-1.77-1.06-2.77-2.95-.97-1.92-.97-4.42h2.78q0 2.54 1.39 4.14 1.42 1.55 3.74 1.55h4.28q2.27 0 3.66-1.06 1.39-1.1 1.39-2.87v-2.62q0-1.4-1.04-2.37-1-.99-2.78-1.27l-6.94-1.23q-2.93-.53-4.55-2.21t-1.62-4.22v-2.21q0-2.99 2.08-4.75 2.12-1.8 5.6-1.8h.69v-4.18h2.77v4.18h.89q3.28 0 5.28 2.13 2 2.09 2 5.53h-2.77q0-2.25-1.23-3.6t-3.28-1.36H29.9q-2.2 0-3.5 1.07-1.32 1.02-1.32 2.78v2.21q0 1.44.97 2.42 1 .98 2.74 1.3z"
    />
  ),
  { fill: 'currentColor' },
);
