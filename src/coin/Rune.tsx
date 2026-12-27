import { createIcon } from '../utils';

// Source: https://github.com/thorchain/Resources/blob/HEAD/Assets/Rune/RUNE-ICON.svg (THORChain's official resources: the RUNE token icon)
// Colored: the official RUNE-ICON.svg (RUNE-TOKEN-ICON: the ᚱ rune in a #33FF99 to #00CCFF gradient on a #1C2731 disc with a 2-wide stroke in the same gradient), shapes unchanged and moved out of the file's Sketch artboard transforms, with the gradient ids renamed; the outer glow filter and the zero-offset shadow under the rune are decoration and are left out. Placed on the 64 grid as a container
// Mono: the disc, out to its stroke, in currentColor with the rune knocked out (evenodd)
/** Rune coin icon (colored). */
export const Rune = /* @__PURE__ */ createIcon(
  'Rune',
  '0 0 64 64',
  (_props, _id) => (
    <g transform="scale(.62745)">
      <defs>
        <linearGradient
          id={`${_id}-rune-a`}
          x1="100%"
          x2="-7.96%"
          y1="50%"
          y2="50%"
        >
          <stop stopColor="#33FF99" />
          <stop offset="1" stopColor="#00CCFF" />
        </linearGradient>
        <linearGradient
          id={`${_id}-rune-b`}
          x1="215.55%"
          x2="-104.27%"
          y1="50%"
          y2="60.88%"
        >
          <stop stopColor="#33FF99" />
          <stop offset="1" stopColor="#00CCFF" />
        </linearGradient>
      </defs>
      <circle
        cx="51"
        cy="51"
        r="50"
        fill="#1C2731"
        stroke={`url(#${_id}-rune-a)`}
        strokeWidth="2"
      />
      <path
        fill={`url(#${_id}-rune-b)`}
        fillRule="evenodd"
        d="M46.92 77H40V22h6.92l17.72 10v7.57L58.32 50.4 68.4 77h-7.37l-10-26.97 7.74-13.47-11.85-6.7Z"
      />
    </g>
  ),
  { fill: 'none', ids: true },
);

/** Rune coin icon (monochrome). */
export const RuneMono = /* @__PURE__ */ createIcon(
  'RuneMono',
  '0 0 64 64',
  () => (
    <path
      fillRule="evenodd"
      d="M0 32a32 32 0 1 0 64 0 32 32 0 1 0-64 0m29.44 16.31H25.1v-34.5h4.34l11.12 6.27v4.75l-3.97 6.8 6.33 16.68h-4.63L32.02 31.4l4.86-8.45-7.44-4.2Z"
    />
  ),
  { fill: 'currentColor' },
);
