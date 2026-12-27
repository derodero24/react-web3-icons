/**
 * The one normalization every dynamic lookup applies, to the identifier it
 * receives and to the keys of the `react-web3-icons/meta` maps alike:
 * lowercase, then drop whitespace, `.`, `-` and `_`. So `'Arbitrum Nova'`,
 * `'arbitrum_nova'` and `'arbitrum-nova'` all match the key
 * `'arbitrum-nova'`, `'Ether.fi'` matches `'etherfi'`, and `'eth'` matches
 * the ticker `'ETH'`.
 *
 * The icon generator (scripts/build-icons) imports this module too and fails
 * when two keys of one map normalize to the same string, so a normalized
 * identifier never matches more than one icon.
 *
 * This module has no imports so that Node can load it from the generator.
 */
export function normalizeKey(key: string): string {
  return key.toLowerCase().replace(/[\s._-]+/g, '');
}

/**
 * The normalization of a contract address, applied to the address a
 * dynamic lookup receives and to the keys of `COIN_ADDRESS_TO_NAME` alike:
 * a hex address (`0x` and hex digits only, as on EVM chains, Sui and
 * Aptos) is case-insensitive and lowercased; anything else (base58 on
 * Solana and Tron, `0x2::sui::SUI` coin types) is matched exactly.
 *
 * Unlike {@link normalizeKey} it keeps `.`, `-` and `_`, which are part of
 * some identifiers (`usdt.tether-token.near`).
 */
export function normalizeAddress(address: string): string {
  return /^0x[0-9a-f]+$/i.test(address) ? address.toLowerCase() : address;
}
