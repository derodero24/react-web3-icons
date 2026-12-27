import { createIcon } from '../utils';

// Source: https://6778953.fs1.hubspotusercontent-na1.net/hubfs/6778953/Pressroom/brandkit/logo-downloads/eurc.zip (Circle's official EURC brand kit, file Token Logo/EURC Token.svg)
// Colored: the official EURC Token.svg (#0B53BF disc, white euro sign and side arcs), placed on the 64 grid as a container. Its clip-path is a full-viewBox rect that clips nothing, and the 0.03-wide #0B53BF strokes on the white glyphs are invisible, so both are left out
// Mono: the disc in currentColor with the euro sign and the two arcs of the same paths knocked out (evenodd), like UsdcMono
/** Eurc coin icon (colored). */
export const Eurc = /* @__PURE__ */ createIcon(
  'Eurc',
  '0 0 64 64',
  () => (
    <>
      <path
        fill="#0B53BF"
        d="M32 64c17.67 0 32-14.33 32-32S49.67 0 32 0 0 14.33 0 32s14.33 32 32 32"
      />
      <path
        fill="white"
        d="M38.8 39.62c-1.4.56-2.92.88-4.38.88-2.9 0-5.62-1.23-6.92-4.2h6.36l1.24-3h-8.34q-.06-.62-.06-1.3t.06-1.3h9.4l1.24-3h-9.9c1.3-2.97 4.03-4.2 6.92-4.2 1.46 0 2.98.32 4.38.88l1.28-3.04c-1.72-.9-3.66-1.33-5.6-1.33-4.68-.01-9.41 2.61-11.13 7.69h-3.07v3h2.45a15 15 0 0 0 0 2.6h-2.45v3h3.07c1.72 5.08 6.45 7.7 11.14 7.7 1.94 0 3.88-.44 5.6-1.34z"
      />
      <path
        fill="white"
        d="M12 32c0-9.06 6.02-16.7 14.24-19.18V8.7C15.76 11.26 8 20.72 8 32s7.76 20.74 18.24 23.3v-4.12C18.02 48.72 12 41.06 12 32"
      />
      <path
        fill="white"
        d="M37.76 8.7v4.12C45.98 15.3 52 22.94 52 32s-6.02 16.7-14.24 19.18v4.12C48.24 52.74 56 43.28 56 32S48.24 11.26 37.76 8.7"
      />
    </>
  ),
  { fill: 'none' },
);

/** Eurc coin icon (monochrome). */
export const EurcMono = /* @__PURE__ */ createIcon(
  'EurcMono',
  '0 0 64 64',
  () => (
    <path
      fillRule="evenodd"
      d="M32 64c17.67 0 32-14.33 32-32S49.67 0 32 0 0 14.33 0 32s14.33 32 32 32m6.8-24.38c-1.4.56-2.92.88-4.38.88-2.9 0-5.62-1.23-6.92-4.2h6.36l1.24-3h-8.34q-.06-.62-.06-1.3t.06-1.3h9.4l1.24-3h-9.9c1.3-2.97 4.03-4.2 6.92-4.2 1.46 0 2.98.32 4.38.88l1.28-3.04c-1.72-.9-3.66-1.33-5.6-1.33-4.68-.01-9.41 2.61-11.13 7.69h-3.07v3h2.45a15 15 0 0 0 0 2.6h-2.45v3h3.07c1.72 5.08 6.45 7.7 11.14 7.7 1.94 0 3.88-.44 5.6-1.34zM12 32c0-9.06 6.02-16.7 14.24-19.18V8.7C15.76 11.26 8 20.72 8 32s7.76 20.74 18.24 23.3v-4.12C18.02 48.72 12 41.06 12 32M37.76 8.7v4.12C45.98 15.3 52 22.94 52 32s-6.02 16.7-14.24 19.18v4.12C48.24 52.74 56 43.28 56 32S48.24 11.26 37.76 8.7"
    />
  ),
  { fill: 'currentColor' },
);
