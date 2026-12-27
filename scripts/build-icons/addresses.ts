/**
 * Contract-address lookup data, derived from the `addresses` field of the
 * coin units (#987):
 *
 *   src/meta/index.ts                          COIN_ADDRESS_TO_NAME
 *   src/dynamic/imports/coin-addresses.ts      chain → lazy import of its table
 *   src/dynamic/imports/addresses/<Chain>.ts   one chain's table
 *
 * A unit lists its addresses by the export name of the chain icon they are
 * deployed on: a chain lookup target such as `Ethereum`, `Base` or
 * `Solana`, which is what `CHAIN_ID_TO_NAME` and `CHAIN_SLUG_TO_NAME`
 * resolve to. So `<CoinIcon chainId address>` and `<CoinIcon chain
 * address>` need no chain table of their own.
 *
 * The keys are stored after {@link normalizeAddress}, which the dynamic
 * lookup applies to its input too. The generator fails on:
 * - addresses on a unit that is not a coin with tickers (the lookup
 *   resolves to the unit's own ticker target);
 * - a chain key that is not a chain lookup target;
 * - on an EVM chain (one with a chain ID), an address that is not `0x` and
 *   40 hex digits, or a mixed-case address whose EIP-55 checksum is wrong;
 * - an address listed twice on one chain, also across units.
 */

import { keccak_256 } from '@noble/hashes/sha3.js';
import { normalizeAddress } from '../../src/dynamic/normalize.ts';
import { quote } from './jsx.ts';
import { compareStrings, type SourceUnit } from './lib.ts';
import type { LookupEntries, LookupMapSpec } from './meta.ts';

/** Chain lookup target → normalized address → coin export name. */
export type CoinAddresses = ReadonlyMap<string, ReadonlyMap<string, string>>;

const EVM_ADDRESS = /^0x[0-9a-fA-F]{40}$/;

/**
 * Whether a mixed-case EVM address carries a valid EIP-55 checksum: each
 * hex letter is uppercase exactly when the matching nibble of the
 * keccak-256 hash of the lowercase address is 8 or more. All-lowercase and
 * all-uppercase addresses carry no checksum and pass.
 */
export function hasValidChecksum(address: string): boolean {
  const hex = address.slice(2);
  if (hex === hex.toLowerCase() || hex === hex.toUpperCase()) {
    return true;
  }
  const hash = keccak_256(new TextEncoder().encode(hex.toLowerCase()));
  return [...hex].every((char, i) => {
    const byte = hash[i >> 1] ?? 0;
    const nibble = i % 2 === 0 ? byte >> 4 : byte & 0x0f;
    return /[0-9]/.test(char) || nibble >= 8 === (char === char.toUpperCase());
  });
}

/** Chain lookup targets, and the EVM ones (those with a chain ID). */
function chainTargets(lookups: ReadonlyMap<LookupMapSpec, LookupEntries>): {
  readonly all: ReadonlySet<string>;
  readonly evm: ReadonlySet<string>;
} {
  const all = new Set<string>();
  const evm = new Set<string>();
  for (const [spec, entries] of lookups) {
    if (spec.category !== 'chain') {
      continue;
    }
    for (const name of entries.values()) {
      all.add(name);
      if (spec.field === 'chainIds') {
        evm.add(name);
      }
    }
  }
  return { all, evm };
}

/** Throws unless `address` is a valid address on the EVM chain `chain`. */
function assertEvmAddress(path: string, chain: string, address: string): void {
  if (!EVM_ADDRESS.test(address)) {
    throw new Error(
      `${path}: addresses.${chain} ${JSON.stringify(address)} is not an EVM address (0x and 40 hex digits)`,
    );
  }
  if (!hasValidChecksum(address)) {
    throw new Error(
      `${path}: addresses.${chain} ${JSON.stringify(address)} has an invalid EIP-55 checksum (a typo?); copy it from the source again or write it in lowercase`,
    );
  }
}

/** Throws unless the unit may declare addresses at all. */
function assertAddressable(unit: SourceUnit): void {
  if (unit.category !== 'coin') {
    throw new Error(
      `${unit.path}: addresses are a lookup key of the coin category only`,
    );
  }
  if ((unit.meta.tickers ?? []).length === 0) {
    throw new Error(
      `${unit.path}: addresses need tickers (an address resolves to the unit's ticker target)`,
    );
  }
}

/** The unit that listed an address. */
interface Claim {
  readonly name: string;
  readonly path: string;
}

/** Records the unit's addresses on one chain in that chain's table. */
function claimAddresses(
  table: Map<string, Claim>,
  unit: SourceUnit,
  chain: string,
  list: readonly string[],
  chains: ReturnType<typeof chainTargets>,
): void {
  if (!chains.all.has(chain)) {
    throw new Error(
      `${unit.path}: addresses.${chain} is not a chain lookup target (one of the names CHAIN_ID_TO_NAME and CHAIN_SLUG_TO_NAME resolve to)`,
    );
  }
  if (list.length === 0) {
    throw new Error(`${unit.path}: addresses.${chain} is empty`);
  }
  for (const address of list) {
    if (chains.evm.has(chain)) {
      assertEvmAddress(unit.path, chain, address);
    }
    const key = normalizeAddress(address);
    const previous = table.get(key);
    if (previous) {
      throw new Error(
        `${unit.path}: addresses.${chain} ${JSON.stringify(address)} is already listed by ${previous.path} (an address may name one coin per chain)`,
      );
    }
    table.set(key, { name: unit.meta.name, path: unit.path });
  }
}

/**
 * Collects the `addresses` of every unit, keyed by chain and normalized
 * address, both sorted. `lookups` are the maps `collectLookups()` built,
 * which name the chain targets.
 */
export function collectCoinAddresses(
  units: readonly SourceUnit[],
  lookups: ReadonlyMap<LookupMapSpec, LookupEntries>,
): CoinAddresses {
  const chains = chainTargets(lookups);
  const tables = new Map<string, Map<string, Claim>>();
  for (const unit of units) {
    const { addresses } = unit.meta;
    if (addresses === undefined) {
      continue;
    }
    assertAddressable(unit);
    for (const [chain, list] of Object.entries(addresses)) {
      const table = tables.get(chain) ?? new Map<string, Claim>();
      tables.set(chain, table);
      claimAddresses(table, unit, chain, list, chains);
    }
  }
  return new Map(
    [...tables]
      .sort(([a], [b]) => compareStrings(a, b))
      .map(([chain, table]) => [
        chain,
        new Map(
          [...table]
            .sort(([a], [b]) => compareStrings(a, b))
            .map(([key, { name }]) => [key, name]),
        ),
      ]),
  );
}

/** Lines of one object literal from `table`, indented by `indent`. */
function tableEntries(
  table: ReadonlyMap<string, string>,
  indent: string,
): string {
  return [...table]
    .map(([key, name]) => `${indent}${quote(key)}: ${quote(name)},`)
    .join('\n');
}

/** The `COIN_ADDRESS_TO_NAME` block of `src/meta/index.ts`. */
export function emitMetaAddresses(addresses: CoinAddresses): string {
  const chains = [...addresses]
    .map(
      ([chain, table]) => `  ${chain}: {
${tableEntries(table, '    ')}
  },`,
    )
    .join('\n');
  return `/**
 * Chain icon base name → contract address → coin icon base name.
 *
 * The chain is what \`CHAIN_ID_TO_NAME\` or \`CHAIN_SLUG_TO_NAME\` resolves
 * to. Hex addresses (EVM, Sui, Aptos) are stored lowercase; others, such as
 * Solana's base58 addresses, as they are written:
 * \`\`\`ts
 * import { CHAIN_ID_TO_NAME, COIN_ADDRESS_TO_NAME } from 'react-web3-icons/meta';
 *
 * const chain = CHAIN_ID_TO_NAME[8453]; // 'Base'
 * const table: Readonly<Record<string, string>> = COIN_ADDRESS_TO_NAME[chain];
 * const name = table['0x833589fcd6edb6e08f4c7c32d4f71b54bda02913']; // 'Usdc'
 * \`\`\`
 */
export const COIN_ADDRESS_TO_NAME = {
${chains}
} as const satisfies {
  readonly [C in keyof typeof chain]?: Readonly<Record<string, keyof typeof coin>>;
};

/** Chain icon base name that has at least one coin address. */
export type CoinAddressChain = keyof typeof COIN_ADDRESS_TO_NAME;`;
}

const HEADER = `// Auto-generated by scripts/build-icons/cli.ts — do not edit manually.
// Regenerate: pnpm run generate-icons
`;

/** Source of `src/dynamic/imports/addresses/<chain>.ts`. */
export function emitChainAddresses(
  chain: string,
  table: ReadonlyMap<string, string>,
): string {
  return `${HEADER}// biome-ignore-all lint/style/useNamingConvention: keys are contract addresses

/**
 * Normalized contract address → coin icon base name, for ${chain}: the
 * chunk \`<CoinIcon address>\` loads for this chain.
 */
export const addresses: Readonly<Record<string, string>> = {
${tableEntries(table, '  ')}
};
`;
}

/** Source of `src/dynamic/imports/coin-addresses.ts`. */
export function emitCoinAddressImports(addresses: CoinAddresses): string {
  const entries = [...addresses.keys()].map(
    chain => `  ${chain}: () => import('./addresses/${chain}'),`,
  );
  return `${HEADER}// biome-ignore-all lint/style/useNamingConvention: keys are chain icon export names (PascalCase)

/**
 * Chain icon base name → lazy import of that chain's address table, so that
 * \`<CoinIcon address>\` downloads the addresses of one chain only.
 */
export const coinAddressImports: Readonly<
  Record<
    string,
    () => Promise<{ readonly addresses: Readonly<Record<string, string>> }>
  >
> = {
${entries.join('\n')}
};
`;
}
