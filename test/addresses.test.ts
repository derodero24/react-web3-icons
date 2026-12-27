// biome-ignore-all lint/style/useNamingConvention: keys are variant suffixes and chain export names, as in the unit files
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import {
  collectCoinAddresses,
  emitChainAddresses,
  emitCoinAddressImports,
  hasValidChecksum,
} from '../scripts/build-icons/addresses.ts';
import { loadCategory, type SourceUnit } from '../scripts/build-icons/lib.ts';
import { collectLookups } from '../scripts/build-icons/meta.ts';
import { SCHEMA_REF } from '../scripts/build-icons/unit.ts';
import { coinAddressImports } from '../src/dynamic/imports/coin-addresses';
import { normalizeAddress } from '../src/dynamic/normalize';
import { CHAIN_ID_TO_NAME, COIN_ADDRESS_TO_NAME } from '../src/meta';

/**
 * The coin address data (#987): the generator's checks on `addresses` in
 * the unit files, and the generated tables against icons/.
 */

const XMLNS = 'xmlns="http://www.w3.org/2000/svg"';
const SVG = `<svg ${XMLNS} viewBox="0 0 24 24"><path d="M0 0h24v24H0z"/></svg>`;
const MONO = `<svg ${XMLNS} viewBox="0 0 24 24" fill="currentColor"/>`;

const tempDirs: string[] = [];
afterAll(() => {
  for (const dir of tempDirs) {
    rmSync(dir, { recursive: true, force: true });
  }
});

/** Files of a unit `category/slug` with `''` and `Mono` variants. */
function unitFiles(
  category: 'chain' | 'coin' | 'defi',
  slug: string,
  name: string,
  extra: Readonly<Record<string, unknown>>,
): Record<string, string> {
  return {
    [`${category}/${slug}.json`]: JSON.stringify({
      $schema: SCHEMA_REF,
      name,
      kind: 'icon',
      variants: {
        '': { file: `${slug}.svg` },
        Mono: { file: `${slug}.mono.svg`, fill: 'currentColor' },
      },
      ...extra,
    }),
    [`${category}/${slug}.svg`]: SVG,
    [`${category}/${slug}.mono.svg`]: MONO,
  };
}

/** Two chains: `Evm` (chain ID 1) and `Other` (a slug only). */
const CHAINS = {
  ...unitFiles('chain', 'evm', 'Evm', { chainIds: [1] }),
  ...unitFiles('chain', 'other', 'Other', { slugs: ['other'] }),
};

/** Loads the chain, coin and defi categories of a fixture `icons/` tree. */
function load(files: Readonly<Record<string, string>>): SourceUnit[] {
  const icons = join(mkdtempSync(join(tmpdir(), 'w3i-addresses-')), 'icons');
  tempDirs.push(join(icons, '..'));
  for (const category of ['chain', 'coin', 'defi']) {
    mkdirSync(join(icons, category), { recursive: true });
  }
  for (const [path, content] of Object.entries({ ...CHAINS, ...files })) {
    writeFileSync(join(icons, path), content);
  }
  return (['chain', 'coin', 'defi'] as const).flatMap(category =>
    loadCategory(icons, category),
  );
}

function collect(files: Readonly<Record<string, string>>) {
  const units = load(files);
  return collectCoinAddresses(units, collectLookups(units));
}

/** The tables as plain arrays, for `toEqual`. */
function entries(addresses: ReturnType<typeof collect>) {
  return [...addresses].map(([chain, table]) => [chain, [...table]]);
}

// EIP-55's own test vectors.
const CHECKSUMMED = [
  '0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed',
  '0xfB6916095ca1df60bB79Ce92cE3Ea74c37c5d359',
  '0xdbF03B407c01E7cD3CBea99509d93f8DDDC8C6FB',
  '0xD1220A0cf47c7B9Be7A2E6BA89F429762e7b9aDb',
];

describe('EIP-55 checksum', () => {
  it.each(CHECKSUMMED)('accepts %s', address => {
    expect(hasValidChecksum(address)).toBe(true);
  });

  it.each(CHECKSUMMED)(
    'rejects %s with one letter in the wrong case',
    address => {
      const i = [...address].findIndex((c, j) => j > 1 && /[a-f]/i.test(c));
      const char = address.charAt(i);
      const flipped =
        char === char.toUpperCase() ? char.toLowerCase() : char.toUpperCase();
      expect(
        hasValidChecksum(address.slice(0, i) + flipped + address.slice(i + 1)),
      ).toBe(false);
    },
  );

  it('accepts all-lowercase and all-uppercase addresses (no checksum)', () => {
    expect(hasValidChecksum(CHECKSUMMED[0]?.toLowerCase() ?? '')).toBe(true);
    expect(
      hasValidChecksum(`0x${CHECKSUMMED[0]?.slice(2).toUpperCase() ?? ''}`),
    ).toBe(true);
  });
});

describe('normalizeAddress', () => {
  it('lowercases hex addresses', () => {
    expect(normalizeAddress('0xABCdef01')).toBe('0xabcdef01');
  });

  it.each([
    'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
    '0x2::sui::SUI',
    'usdt.tether-token.near',
    '0xGG',
  ])('keeps %s as it is', address => {
    expect(normalizeAddress(address)).toBe(address);
  });
});

describe('collectCoinAddresses', () => {
  it('collects normalized, sorted tables per chain', () => {
    const addresses = collect({
      ...unitFiles('coin', 'bbb', 'Bbb', {
        tickers: ['BBB'],
        addresses: {
          Other: ['So1anaLikeAddress'],
          Evm: [CHECKSUMMED[0]],
        },
      }),
      ...unitFiles('coin', 'aaa', 'Aaa', {
        tickers: ['AAA'],
        addresses: { Evm: [CHECKSUMMED[1], CHECKSUMMED[2]] },
      }),
    });
    expect(entries(addresses)).toEqual([
      [
        'Evm',
        [
          ['0x5aaeb6053f3e94c9b9a09f33669435e7ef1beaed', 'Bbb'],
          ['0xdbf03b407c01e7cd3cbea99509d93f8dddc8c6fb', 'Aaa'],
          ['0xfb6916095ca1df60bb79ce92ce3ea74c37c5d359', 'Aaa'],
        ],
      ],
      ['Other', [['So1anaLikeAddress', 'Bbb']]],
    ]);
  });

  it('accepts any token identifier on a chain without a chain ID', () => {
    const addresses = collect(
      unitFiles('coin', 'aaa', 'Aaa', {
        tickers: ['AAA'],
        addresses: { Other: ['0xABC::coin::AAA', 'aaa.token.near'] },
      }),
    );
    expect(entries(addresses)).toEqual([
      [
        'Other',
        [
          ['0xABC::coin::AAA', 'Aaa'],
          ['aaa.token.near', 'Aaa'],
        ],
      ],
    ]);
  });

  it.each([
    [
      'addresses outside the coin category',
      unitFiles('defi', 'aaa', 'Aaa', {
        slugs: ['aaa'],
        addresses: { Evm: [CHECKSUMMED[0]] },
      }),
      /defi\/aaa\.json: addresses are a lookup key of the coin category only/,
    ],
    [
      'a coin without tickers',
      unitFiles('coin', 'aaa', 'Aaa', { addresses: { Evm: [CHECKSUMMED[0]] } }),
      /coin\/aaa\.json: addresses need tickers/,
    ],
    [
      'a chain that is not a lookup target',
      unitFiles('coin', 'aaa', 'Aaa', {
        tickers: ['AAA'],
        addresses: { Nope: [CHECKSUMMED[0]] },
      }),
      /coin\/aaa\.json: addresses\.Nope is not a chain lookup target/,
    ],
    [
      'an empty list',
      unitFiles('coin', 'aaa', 'Aaa', {
        tickers: ['AAA'],
        addresses: { Evm: [] },
      }),
      /coin\/aaa\.json: addresses\.Evm is empty/,
    ],
    [
      'a malformed EVM address',
      unitFiles('coin', 'aaa', 'Aaa', {
        tickers: ['AAA'],
        addresses: { Evm: ['0x1234'] },
      }),
      /coin\/aaa\.json: addresses\.Evm "0x1234" is not an EVM address/,
    ],
    [
      'a wrong EIP-55 checksum',
      unitFiles('coin', 'aaa', 'Aaa', {
        tickers: ['AAA'],
        addresses: { Evm: ['0x5AAeb6053F3E94C9b9A09f33669435E7Ef1BeAed'] },
      }),
      /coin\/aaa\.json: addresses\.Evm "0x5AAe[^"]*" has an invalid EIP-55 checksum/,
    ],
    [
      'an address listed twice on one chain',
      {
        ...unitFiles('coin', 'aaa', 'Aaa', {
          tickers: ['AAA'],
          addresses: { Evm: [CHECKSUMMED[0]] },
        }),
        ...unitFiles('coin', 'bbb', 'Bbb', {
          tickers: ['BBB'],
          addresses: { Evm: [CHECKSUMMED[0]?.toLowerCase()] },
        }),
      },
      /coin\/bbb\.json: addresses\.Evm "0x5aae[^"]*" is already listed by icons\/coin\/aaa\.json/,
    ],
  ])('rejects %s', (_, files, error) => {
    expect(() => collect(files)).toThrow(error);
  });

  it('emits one chunk per chain and an import map of them', () => {
    const addresses = collect(
      unitFiles('coin', 'aaa', 'Aaa', {
        tickers: ['AAA'],
        addresses: { Evm: [CHECKSUMMED[0]], Other: ['xyz'] },
      }),
    );
    expect(emitCoinAddressImports(addresses)).toContain(
      "  Evm: () => import('./addresses/Evm'),\n  Other: () => import('./addresses/Other'),\n",
    );
    expect(emitChainAddresses('Other', new Map([['xyz', 'Aaa']]))).toContain(
      "  'xyz': 'Aaa',\n",
    );
  });
});

describe('COIN_ADDRESS_TO_NAME', () => {
  it('maps every address of icons/ to its coin', () => {
    const units = (['chain', 'coin'] as const).flatMap(category =>
      loadCategory(join(import.meta.dirname, '../icons'), category),
    );
    const declared = units.flatMap(unit =>
      Object.entries(unit.meta.addresses ?? {}).flatMap(([chain, list]) =>
        list.map(address => [chain, normalizeAddress(address), unit.meta.name]),
      ),
    );
    const generated = Object.entries(COIN_ADDRESS_TO_NAME).flatMap(
      ([chain, table]) =>
        Object.entries(table).map(([address, name]) => [chain, address, name]),
    );
    expect(declared.length).toBeGreaterThan(0);
    expect(generated).toEqual(
      expect.arrayContaining(declared.map(row => expect.arrayContaining(row))),
    );
    expect(generated).toHaveLength(declared.length);
  });

  it('resolves USDC on Base through CHAIN_ID_TO_NAME', () => {
    const table: Readonly<Record<string, string>> =
      COIN_ADDRESS_TO_NAME[CHAIN_ID_TO_NAME[8453]];
    expect(table['0x833589fcd6edb6e08f4c7c32d4f71b54bda02913']).toBe('Usdc');
  });

  it('is split into one lazily loaded chunk per chain', async () => {
    const chunks = await Promise.all(
      Object.entries(coinAddressImports).map(async ([chain, load]) => [
        chain,
        (await load()).addresses,
      ]),
    );
    expect(Object.fromEntries(chunks)).toEqual(COIN_ADDRESS_TO_NAME);
  });
});
