import { createIcon } from '../utils';

// Source: https://files.multiversx.com/MultiversX-Media-Kit.zip (official MultiversX media kit, linked from multiversx.com: EGLD Token/egld-token-logo.svg)
// Colored: the official egld-token-logo.svg (the #23F7DD MultiversX X on a black disc drawn as a 300x300 rect with rx 150), placed on the 64 grid as a container. The EGLD token is published only as this disc; the stand-alone X is the MultiversX brand mark, so the disc is the base icon and there is no separate Circle variant
// Mono: the disc in currentColor with the X knocked out (evenodd)
/** Egld coin icon (colored). */
export const Egld = /* @__PURE__ */ createIcon(
  'Egld',
  '0 0 64 64',
  () => (
    <g transform="scale(.21333)">
      <circle cx="150" cy="150" r="150" fill="black" />
      <path
        fill="#23F7DD"
        d="m158.48 149.93 70.23-37.4L216.91 90l-64.34 25.85c-1.65.67-3.5.67-5.14 0L83.08 90l-11.83 22.6 70.23 37.4-70.23 37.4L83.08 210l64.35-26.05a7 7 0 0 1 5.14 0l64.35 25.92 11.83-22.6z"
      />
    </g>
  ),
  { fill: 'none' },
);

/** Egld coin icon (monochrome). */
export const EgldMono = /* @__PURE__ */ createIcon(
  'EgldMono',
  '0 0 64 64',
  () => (
    <path
      fillRule="evenodd"
      d="M0 32a32 32 0 1 0 64 0 32 32 0 1 0-64 0m33.8-.01 15-7.98-2.53-4.81-13.72 5.51a1.4 1.4 0 0 1-1.1 0L17.72 19.2l-2.52 4.82L30.18 32 15.2 39.98l2.52 4.82 13.73-5.56a1.5 1.5 0 0 1 1.1 0l13.73 5.53 2.52-4.82z"
    />
  ),
  { fill: 'currentColor' },
);
