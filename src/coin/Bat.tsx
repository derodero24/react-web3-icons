import { createIcon } from '../utils';

// Source: https://basicattentiontoken.org/static-assets/images/bat-logo.svg (official BAT site logo)
// Colored: the official bat-logo.svg of basicattentiontoken.org (the #FF4724, #9E1F63 and #662D91 faces around the white centre), paths unchanged and placed on the 64 grid; its drop-shadow filter is decoration and is left out. It matches the token image on CoinGecko (checked 2026-12-27)
// Mono: the outline of the three faces as one currentColor path with the centre triangle knocked out (evenodd), so no seams show between the faces
/** Bat coin icon (colored). */
export const Bat = /* @__PURE__ */ createIcon(
  'Bat',
  '0 0 64 64',
  () => (
    <>
      <path
        fill="#FF4724"
        fillRule="evenodd"
        d="m4.1 55.97 16.52-9.6L32 26.65V7.61q-.47 0-.83.59L17.7 31.58 4.2 54.96q-.33.61-.1 1.01"
      />
      <path
        fill="#9E1F63"
        fillRule="evenodd"
        d="M32 7.6v19.04l11.4 19.74 16.5 9.6q.24-.4-.1-1.02L46.33 31.58 32.83 8.2q-.36-.6-.83-.6"
      />
      <path
        fill="#662D91"
        fillRule="evenodd"
        d="m59.9 55.97-16.51-9.6H20.62L4.1 55.98c.15.26.47.43.93.43h53.95q.7-.01.93-.43"
      />
      <path fill="#fff" fillRule="evenodd" d="M20.62 46.38h22.77L32 26.64z" />
    </>
  ),
  { fill: 'none' },
);

/** Bat coin icon (monochrome). */
export const BatMono = /* @__PURE__ */ createIcon(
  'BatMono',
  '0 0 64 64',
  () => (
    <path
      fillRule="evenodd"
      d="M32 7.6q.47 0 .83.6l13.49 23.38L59.8 54.96q.32.61.1 1.01-.23.41-.93.43H5.03q-.7-.01-.93-.43-.23-.4.1-1l13.49-23.4L31.18 8.2q.35-.6.82-.6M20.62 46.39h22.77L32 26.64Z"
    />
  ),
  { fill: 'currentColor' },
);
