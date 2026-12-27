# Iconify Collections

Every release ships the icon set as two
[IconifyJSON](https://iconify.design/docs/types/iconify-json.html)
collections, generated from `icons/` by
`scripts/build-icons/emit-iconify.ts` during `pnpm run build`:

| npm subpath | File | Prefix | Contents |
| --- | --- | --- | --- |
| `react-web3-icons/iconify.json` | `dist/iconify.json` | `web3` | Colored variants (`palette: true`) |
| `react-web3-icons/iconify-mono.json` | `dist/iconify-mono.json` | `web3-mono` | `*Mono` variants in `currentColor` (`palette: false`) |

Icon names are `<category>-<kebab-name>` (`chain-ethereum`,
`chain-ethereum-circle-mono`). Ticker and re-export names become Iconify
aliases (`coin-btc` → `chain-bitcoin`); deprecated exports stay as hidden
icons or hidden aliases, so existing references keep resolving without
showing up in search. Internal SVG ids are prefixed per icon
(`chain-arbitrum-circle-mono_arb-circle-a`), and colours declared on a
source's root `<svg>` are kept on a wrapping `<g>`. See the
[README](../README.md#other-frameworks-iconify) for usage.

## Metadata

`info` follows `IconifyInfo` from `@iconify/types`:

| Field | Value |
| --- | --- |
| `name` | `React Web3 Icons` / `React Web3 Icons Mono` |
| `total` | Number of visible icons, counted as Iconify counts them (hidden icons and aliases excluded) |
| `version` | The package version the file ships in |
| `author` | `derodero24`, linking to this repository |
| `license` | `MIT` (SPDX `MIT`), linking to `LICENSE` |
| `samples` | `chain-ethereum`, `chain-bitcoin`, `chain-solana`, `wallet-meta-mask`, `dex-uniswap`, `exchange-binance` (`-mono` in the mono set) |
| `height` | `64`: every icon is drawn on the same 64×64 grid (see [Optical Size](../CONTRIBUTING.md#optical-size)) |
| `displayHeight` | `16`: `height` scaled by powers of two into Iconify's 16–24 preview range, as Iconify derives it |
| `category` | `Logos`, the section Iconify lists brand sets under (Simple Icons, SVG Logos, Web3 Icons, Cryptocurrency Icons) |
| `palette` | `true` for `web3`, `false` for `web3-mono` |

`tags` is not set: Iconify uses it for a fixed set of drawing traits
("Has Padding", "Precise Shapes", "Uses Stroke", …) that do not hold across
brand artwork: containers fill the whole grid while bare marks are padded,
and shapes follow each brand's own geometry rather than a pixel grid.

## Validation

`test/iconify.test.ts` builds both collections in memory and checks them
with Iconify's own libraries, the same ones Iconify's tooling uses to import
and clean up sets:

- `@iconify/utils`: `validateIconSet` (strict, without `fix`) and
  `quicklyValidateIconSet` accept each set unchanged, and
  `convertIconSetInfo` parses `info` without dropping a field.
- `@iconify/tools`, for every icon body: `checkBadTags` finds no unknown or
  unsafe elements, `cleanupSVG` leaves the body unchanged,
  `analyseSVGStructure` finds no broken references, and `validateColors`
  finds only `currentColor` in mono icons, no `currentColor` in colored ones,
  and no unset colours. `detectIconSetPalette` agrees with `info.palette`.
- Every sample is a visible icon, and `info.height` is present exactly when
  all icons share a height.

One known exception: `cleanupSVG` drops `mix-blend-mode` (which Iconify does
not support) from `chain-astar` and `domain-ens`. Those are blend effects of
the official artwork; if a consumer's toolchain cleans the bodies with
`cleanupSVG`, the two icons render without them. The test allows that change
for these two icons only.

## Trademarks

The IconifyJSON format has no field for a trademark notice, so it lives here
and in the [README](../README.md#trademarks): all product names, logos and
brands in these collections are the property of their respective owners and
are used for identification only. Their inclusion does not imply affiliation
with or endorsement by the trademark holders. The MIT license covers the
collection files, not the trademarks; use of a logo remains subject to its
owner's brand guidelines.

## Distribution

The collections are distributed only through the npm package. They are not
part of the public Iconify API (`api.iconify.design`) or `@iconify/json`: a
listing request ([iconify/icon-sets#353](https://github.com/iconify/icon-sets/issues/353))
was closed as not planned in October 2026, and there are no plans to submit
again. Consumers register the JSON from `react-web3-icons` with
`addCollection` (see the [README](../README.md#other-frameworks-iconify)) or
as a custom collection in build-time tools, which keeps the icons pinned to
the package version they install.

Nothing beyond the normal release is needed to keep them fresh. The release
workflow builds `dist/` (including both JSON files) and packs it before
publishing, so every npm version carries collections generated from the same
`icons/` tree as its components, with `info.version` and `info.total`
updated.

## unplugin-icons

The sets are not in `@iconify/json`, so register the shipped JSON as custom
collections:

```ts
// vite.config.ts
import { getIconData, iconToHTML, iconToSVG } from '@iconify/utils';
import Icons from 'unplugin-icons/vite';
import web3 from 'react-web3-icons/iconify.json' with { type: 'json' };
import web3Mono from 'react-web3-icons/iconify-mono.json' with { type: 'json' };
import { defineConfig } from 'vite';

const loader = (set: typeof web3) => (name: string) => {
  const icon = getIconData(set, name);
  if (!icon) return undefined;
  const { attributes, body } = iconToSVG(icon);
  return iconToHTML(body, attributes);
};

export default defineConfig({
  plugins: [
    Icons({
      customCollections: { web3: loader(web3), 'web3-mono': loader(web3Mono) },
    }),
  ],
});
```

Then import icons as `~icons/web3/chain-ethereum` or
`~icons/web3-mono/chain-ethereum-mono`.
