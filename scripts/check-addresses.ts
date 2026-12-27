#!/usr/bin/env node
// biome-ignore-all lint/style/useNamingConvention: PLATFORMS and UNCOMPARABLE keys are chain icon export names (PascalCase)
/**
 * Cross-checks the coin `addresses` of icons/ against CoinGecko's platform
 * data (#987). For every address it looks for CoinGecko coins with that
 * contract on that chain, and reports the address when none of them has
 * one of the unit's tickers as its symbol, or when CoinGecko does not list
 * it at all.
 *
 *   node scripts/check-addresses.ts
 *
 * A maintainer runs this by hand, for example before a release; CI never
 * depends on the network. The source of truth stays the issuer's own docs
 * (each unit's `source`): a mismatch is a lead to check there, and an
 * address CoinGecko lacks may still be right. Exits 1 on any finding.
 */

import { join, resolve } from 'node:path';
import { normalizeAddress } from '../src/dynamic/normalize.ts';
import { loadCategory } from './build-icons/lib.ts';
import { isRecord } from './guards.ts';

const ROOT = resolve(import.meta.dirname, '..');
const COINS_LIST =
  'https://api.coingecko.com/api/v3/coins/list?include_platform=true';

/** Chain icon base name → CoinGecko asset platform id. */
const PLATFORMS: Readonly<Record<string, string>> = {
  Abstract: 'abstract',
  Aptos: 'aptos',
  Arbitrum: 'arbitrum-one',
  Astar: 'astar',
  Avalanche: 'avalanche',
  Base: 'base',
  Berachain: 'berachain',
  Blast: 'blast',
  BnbSmartChain: 'binance-smart-chain',
  Celo: 'celo',
  Cronos: 'cronos',
  Ethereum: 'ethereum',
  GnosisChain: 'xdai',
  Hyperliquid: 'hyperevm',
  Ink: 'ink',
  Kaia: 'klay-token',
  Kava: 'kava',
  Linea: 'linea',
  Mantle: 'mantle',
  Metis: 'metis-andromeda',
  Mode: 'mode',
  Monad: 'monad',
  Near: 'near-protocol',
  OpBnb: 'opbnb',
  Optimism: 'optimistic-ethereum',
  Plasma: 'plasma',
  Polygon: 'polygon-pos',
  Ronin: 'ronin',
  Rootstock: 'rootstock',
  Scroll: 'scroll',
  Sei: 'sei-v2',
  Solana: 'solana',
  Soneium: 'soneium',
  Sonic: 'sonic',
  Sui: 'sui',
  Taiko: 'taiko',
  Ton: 'the-open-network',
  Tron: 'tron',
  Unichain: 'unichain',
  WorldChain: 'world-chain',
  Zksync: 'zksync',
  Zora: 'zora-network',
};

/**
 * Chains whose addresses CoinGecko writes in another form, with the reason;
 * their addresses are skipped, not reported.
 */
const UNCOMPARABLE: Readonly<Record<string, string>> = {
  Stellar:
    'CoinGecko lists the Soroban contract (C…), issuers the classic asset (CODE-ISSUER)',
};

interface CoinGeckoCoin {
  readonly symbol: string;
  readonly platforms: Readonly<Record<string, string>>;
}

function isCoin(value: unknown): value is CoinGeckoCoin {
  if (!isRecord(value)) {
    return false;
  }
  const { symbol, platforms } = value;
  return typeof symbol === 'string' && isRecord(platforms);
}

/** `platform address` → upper-case symbols of the coins with it. */
async function fetchContracts(): Promise<Map<string, Set<string>>> {
  // CoinGecko rejects requests without a browser-like User-Agent.
  const response = await fetch(COINS_LIST, {
    headers: { 'User-Agent': 'Mozilla/5.0 (react-web3-icons address check)' },
  });
  if (!response.ok) {
    throw new Error(`${COINS_LIST}: HTTP ${response.status}`);
  }
  const body: unknown = await response.json();
  if (!(Array.isArray(body) && body.every(isCoin))) {
    throw new Error(`${COINS_LIST}: unexpected response`);
  }
  const contracts = new Map<string, Set<string>>();
  for (const coin of body) {
    for (const [platform, address] of Object.entries(coin.platforms)) {
      if (address) {
        const key = `${platform} ${normalizeAddress(address)}`;
        const symbols = contracts.get(key) ?? new Set<string>();
        symbols.add(coin.symbol.toUpperCase());
        contracts.set(key, symbols);
      }
    }
  }
  return contracts;
}

const contracts = await fetchContracts();
const findings: string[] = [];
let checked = 0;
let skipped = 0;
for (const unit of loadCategory(join(ROOT, 'icons'), 'coin')) {
  const tickers = new Set(unit.meta.tickers ?? []);
  for (const [chain, list] of Object.entries(unit.meta.addresses ?? {})) {
    if (Object.hasOwn(UNCOMPARABLE, chain)) {
      skipped += list.length;
      continue;
    }
    const platform = PLATFORMS[chain];
    if (platform === undefined) {
      findings.push(
        `${unit.path}: ${chain} has no CoinGecko platform in scripts/check-addresses.ts`,
      );
      continue;
    }
    for (const address of list) {
      checked += 1;
      const symbols = contracts.get(`${platform} ${normalizeAddress(address)}`);
      if (symbols === undefined) {
        findings.push(
          `${unit.path}: ${chain} ${address} is not on CoinGecko (${platform})`,
        );
      } else if (![...symbols].some(symbol => tickers.has(symbol))) {
        findings.push(
          `${unit.path}: ${chain} ${address} is ${[...symbols].join(', ')} on CoinGecko, not ${[...tickers].join(', ')}`,
        );
      }
    }
  }
}

for (const finding of findings) {
  console.log(finding);
}
console.log(
  `${checked} address(es) checked, ${skipped} skipped (see UNCOMPARABLE), ${findings.length} finding(s).`,
);
process.exitCode = findings.length > 0 ? 1 : 0;
