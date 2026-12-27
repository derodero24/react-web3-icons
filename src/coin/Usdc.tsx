import { createIcon } from '../utils';

// Source: https://6778953.fs1.hubspotusercontent-na1.net/hubfs/6778953/Pressroom/brandkit/logo-downloads/usdc.zip (Circle's official USDC brand kit, file Token Logo/USDC Token.svg)
// Source: https://developers.circle.com/stablecoins/usdc-contract-addresses (Circle's list of native USDC contracts, mainnet; checked 2026-12-27)
// Colored: the official USDC Token.svg unchanged (#0B53BF disc, white $ and side arcs), placed on the 64 grid as a container
// Mono: the disc in currentColor with the $ and the two arcs of the same paths knocked out (evenodd)
// UsdcCircle / UsdcCircleMono: aliases of Usdc / UsdcMono. The official USDC token mark is already round (the brand kit has no other disc composition), so the Circle variants render it instead of the legacy cryptologos-derived disc they used to (#815)
// Addresses: Circle's native USDC contracts only (bridged USDC.e is left out, #987). Circle's page writes the World Chain address with a wrong EIP-55 checksum (the same address in other letter case); it is stored with the correct one
/** Usdc coin icon (colored). */
export const Usdc = /* @__PURE__ */ createIcon(
  'Usdc',
  '0 0 64 64',
  () => (
    <>
      <path
        fill="#0B53BF"
        d="M32 63.99c17.67 0 31.99-14.32 31.99-31.99S49.67.01 32 .01.01 14.33.01 32 14.33 63.99 32 63.99"
      />
      <path
        fill="white"
        d="M37.76 8.71v4.12C45.98 15.3 51.99 22.94 51.99 32s-6.01 16.7-14.23 19.17v4.12C48.23 52.73 55.99 43.28 55.99 32S48.23 11.27 37.76 8.71"
      />
      <path
        fill="white"
        d="M12 32c0-9.06 6.03-16.7 14.24-19.17V8.7C15.77 11.27 8.01 20.72 8.01 32s7.76 20.73 18.23 23.3v-4.13C18.03 48.71 12.01 41.06 12.01 32"
      />
      <path
        fill="white"
        d="M40.6 36.46c0-8.18-12.82-4.82-12.82-9.34 0-1.62 1.3-2.66 3.78-2.66 2.96 0 3.98 1.44 4.3 3.38h4.08c-.37-3.64-2.46-5.94-5.94-6.62v-3.21h-4v3.1c-3.82.48-6.22 2.7-6.22 6.01 0 8.22 12.84 5.14 12.84 9.58 0 1.68-1.62 2.8-4.36 2.8-3.58 0-4.76-1.58-5.2-3.76h-3.98c.26 3.99 2.72 6.48 6.92 7.1V46h4v-3.1c4.1-.54 6.6-2.92 6.6-6.43"
      />
    </>
  ),
  {},
);

/** Usdc coin icon (monochrome). */
export const UsdcMono = /* @__PURE__ */ createIcon(
  'UsdcMono',
  '0 0 64 64',
  () => (
    <path
      fillRule="evenodd"
      d="M32 63.99c17.67 0 31.99-14.32 31.99-31.99S49.67.01 32 .01.01 14.33.01 32 14.33 63.99 32 63.99M37.76 8.7v4.12C45.98 15.3 51.99 22.94 51.99 32s-6.01 16.7-14.23 19.17v4.12C48.23 52.73 55.99 43.28 55.99 32S48.23 11.27 37.76 8.71M12 32c0-9.06 6.02-16.7 14.23-19.17V8.7C15.77 11.27 8.01 20.72 8.01 32s7.76 20.73 18.23 23.3v-4.13C18.03 48.71 12.01 41.06 12.01 32m28.59 4.46c0-8.18-12.82-4.82-12.82-9.34 0-1.62 1.3-2.66 3.78-2.66 2.96 0 3.98 1.44 4.3 3.38h4.08c-.37-3.64-2.46-5.94-5.94-6.62v-3.21h-4v3.1c-3.82.48-6.22 2.7-6.22 6.01 0 8.22 12.84 5.14 12.84 9.58 0 1.68-1.62 2.8-4.36 2.8-3.58 0-4.76-1.58-5.2-3.76h-3.98c.26 3.99 2.72 6.48 6.92 7.1V46h4v-3.1c4.1-.54 6.6-2.92 6.6-6.43"
    />
  ),
  { fill: 'currentColor' },
);

/** Usdc Circle coin icon (colored). */
export const UsdcCircle = Usdc;

/** Usdc Circle coin icon (monochrome). */
export const UsdcCircleMono = UsdcMono;
