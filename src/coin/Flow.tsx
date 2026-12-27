import { createIcon } from '../utils';

// Source: https://cdn.prod.website-files.com/68d31a0a137e203bcf661ec5/68d31a0a137e203bcf6624f6_flow-logo.svg (the header logo of flow.com)
// Colored: the symbol of the flow.com header logo (the #00EF8B disc with the white Flow mark and its #00EF8B centre square), paths unchanged without the wordmark; placed on the 64 grid as a container. It matches the token image on CoinGecko (checked 2026-12-27)
// Mono: the disc in currentColor with the white shapes knocked out (evenodd) and the centre square filled back, as in the coloured mark
/** Flow coin icon (colored). */
export const Flow = /* @__PURE__ */ createIcon(
  'Flow',
  '0 0 64 64',
  () => (
    <>
      <path
        fill="#00EF8B"
        d="M32 64c17.5 0 31.7-14.32 31.7-32S49.5 0 32 0 .3 14.32.3 32 14.5 64 32 64"
      />
      <path fill="white" d="M45.91 27h-8.95v9.03h8.94z" />
      <path
        fill="white"
        d="M28.02 39.41q-.02 1.04-.57 1.89-.57.86-1.51 1.25a3.4 3.4 0 0 1-3.66-.73q-.72-.75-.92-1.74t.18-1.96a3.6 3.6 0 0 1 1.25-1.52q.84-.57 1.87-.58h3.36V27h-3.36c-2.44 0-4.82.73-6.85 2.09a12.4 12.4 0 0 0-4.53 5.58 12.6 12.6 0 0 0-.7 7.17 12.5 12.5 0 0 0 3.37 6.37 12 12 0 0 0 6.3 3.39c2.38.48 4.86.24 7.12-.7a12 12 0 0 0 5.52-4.6 12.6 12.6 0 0 0 2.07-6.87v-3.4h-8.94z"
      />
      <path
        fill="white"
        d="M40.32 22.47h10.07v-9.03H40.32c-3.26 0-6.4 1.32-8.7 3.65A12.6 12.6 0 0 0 28 25.87V27h8.96v-1.13c0-.9.36-1.77.98-2.4a3.4 3.4 0 0 1 2.38-1"
      />
      <path fill="#00EF8B" d="M28.02 36.02h8.93V27h-8.93z" />
    </>
  ),
  { fill: 'none' },
);

/** Flow coin icon (monochrome). */
export const FlowMono = /* @__PURE__ */ createIcon(
  'FlowMono',
  '0 0 64 64',
  () => (
    <>
      <path
        fillRule="evenodd"
        d="M32 64c17.5 0 31.7-14.32 31.7-32S49.5 0 32 0 .3 14.32.3 32 14.5 64 32 64m13.91-37h-8.95v9.03h8.94zm-17.9 12.41q0 1.04-.56 1.89-.57.86-1.51 1.25a3.4 3.4 0 0 1-3.66-.73q-.72-.75-.92-1.74t.18-1.96a3.6 3.6 0 0 1 1.25-1.52q.84-.57 1.87-.58h3.36V27h-3.36c-2.44 0-4.82.73-6.85 2.09a12.4 12.4 0 0 0-4.53 5.58 12.6 12.6 0 0 0-.7 7.17 12.5 12.5 0 0 0 3.37 6.37 12 12 0 0 0 6.3 3.39c2.38.48 4.86.24 7.12-.7a12 12 0 0 0 5.52-4.6 12.6 12.6 0 0 0 2.07-6.87v-3.4h-8.94zm12.31-16.94h10.07v-9.03H40.32c-3.26 0-6.4 1.32-8.7 3.65A12.6 12.6 0 0 0 28 25.87V27h8.96v-1.13c0-.9.36-1.77.98-2.4a3.4 3.4 0 0 1 2.38-1"
      />
      <path d="M28.02 36.02h8.93V27h-8.93z" />
    </>
  ),
  { fill: 'currentColor' },
);
