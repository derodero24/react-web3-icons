'use client';

import type {
  BridgeSlug,
  ChainId,
  ChainSlug,
  DefiSlug,
  DexSlug,
  ExchangeSlug,
  OracleSlug,
  Ticker,
  WalletSlug,
} from '../meta';
import { createDynamicIcon, type DynamicIconProps } from './DynamicIcon';
import {
  type BridgeVariant,
  bridgeImports,
  bridgeVariants,
} from './imports/bridge';
import {
  type ChainVariant,
  chainImports,
  chainVariants,
} from './imports/chain';
import { type CoinVariant, coinImports, coinVariants } from './imports/coin';
import { type DefiVariant, defiImports, defiVariants } from './imports/defi';
import { type DexVariant, dexImports, dexVariants } from './imports/dex';
import {
  type ExchangeVariant,
  exchangeImports,
  exchangeVariants,
} from './imports/exchange';
import {
  type OracleVariant,
  oracleImports,
  oracleVariants,
} from './imports/oracle';
import {
  type WalletVariant,
  walletImports,
  walletVariants,
} from './imports/wallet';
import {
  resolveBridgeSlug,
  resolveChain,
  resolveCoin,
  resolveDefiSlug,
  resolveDexSlug,
  resolveExchangeSlug,
  resolveOracleSlug,
  resolveWalletSlug,
} from './resolve';

export type {
  BridgeVariant,
  ChainVariant,
  CoinVariant,
  DefiVariant,
  DexVariant,
  ExchangeVariant,
  OracleVariant,
  WalletVariant,
};

// Identifier props are typed `<Key> | (string & {})`: editors suggest the
// known keys, and any string (API data, connector ids, user input) still
// type-checks, since it is resolved at runtime anyway: case-insensitively,
// ignoring whitespace, `.`, `-` and `_` (see normalize.ts). An identifier
// nothing matches renders `fallback`. The identifier prop is required, but its
// value may be `undefined` (data that is not loaded yet, such as wagmi's
// `useAccount().chainId` before a wallet connects), which renders `fallback`.
// `variant` is strict: one of the category's variants.

/** Props of {@link ChainIcon}: `chainId`, `name`, or both. */
export type ChainIconProps = DynamicIconProps<ChainVariant> &
  (
    | {
        /**
         * EVM chain ID (e.g. `1`, `8453`). Takes precedence over `name`; an
         * unknown chain ID falls back to `name`.
         */
        chainId: ChainId | (number & {}) | undefined;
        /**
         * Chain slug, normalized (e.g. `'ethereum'`, `'Arbitrum Nova'`,
         * `'arbitrum-one'`). Used when `chainId` is absent or unknown.
         */
        name?: ChainSlug | (string & {}) | undefined;
      }
    | {
        /**
         * EVM chain ID (e.g. `1`, `8453`). Takes precedence over `name`; an
         * unknown chain ID falls back to `name`.
         */
        chainId?: ChainId | (number & {}) | undefined;
        /**
         * Chain slug, normalized (e.g. `'ethereum'`, `'Arbitrum Nova'`,
         * `'arbitrum-one'`). Used when `chainId` is absent or unknown.
         */
        name: ChainSlug | (string & {}) | undefined;
      }
  );

/** Props of {@link CoinIcon} that look the coin up by ticker. */
export interface CoinIconProps extends DynamicIconProps<CoinVariant> {
  /** Ticker symbol, case-insensitive (e.g. `'ETH'`, `'btc'`). */
  symbol: Ticker | (string & {}) | undefined;
  address?: undefined;
  chainId?: undefined;
  chain?: undefined;
}

interface CoinAddressIdentifiers {
  /**
   * Contract address of the token on the chain. Hex addresses (EVM, Sui,
   * Aptos) are case-insensitive; others, such as Solana's base58
   * addresses, must match exactly. An address with no icon falls back to
   * `symbol`.
   */
  address: string | undefined;
  /** Ticker symbol, used when the address has no icon (e.g. `'USDC'`). */
  symbol?: Ticker | (string & {}) | undefined;
}

/**
 * Props of {@link CoinIcon} that look the coin up by contract address: the
 * chain is required, as `chainId` (EVM), `chain` (a chain slug), or both,
 * like {@link ChainIconProps}.
 */
export type CoinIconAddressProps = DynamicIconProps<CoinVariant> &
  CoinAddressIdentifiers &
  (
    | {
        /** EVM chain ID (e.g. `8453`). Takes precedence over `chain`. */
        chainId: ChainId | (number & {}) | undefined;
        /** Chain slug (e.g. `'solana'`, `'base'`), used when `chainId` is absent or unknown. */
        chain?: ChainSlug | (string & {}) | undefined;
      }
    | {
        /** EVM chain ID (e.g. `8453`). Takes precedence over `chain`. */
        chainId?: ChainId | (number & {}) | undefined;
        /** Chain slug (e.g. `'solana'`, `'base'`), used when `chainId` is absent or unknown. */
        chain: ChainSlug | (string & {}) | undefined;
      }
  );

/** Props of {@link CoinIcon}: by ticker, or by contract address and chain. */
export type CoinIconAnyProps = CoinIconProps | CoinIconAddressProps;

export interface WalletIconProps extends DynamicIconProps<WalletVariant> {
  /**
   * Wallet name or connector id, normalized (e.g. `'metamask'`, `'metaMaskSDK'`,
   * `'phantom'`, `'Trust Wallet'`).
   */
  name: WalletSlug | (string & {}) | undefined;
}

export interface ExchangeIconProps extends DynamicIconProps<ExchangeVariant> {
  /** Exchange name, normalized (e.g. `'binance'`, `'Crypto.com'`). */
  name: ExchangeSlug | (string & {}) | undefined;
}

export interface DefiIconProps extends DynamicIconProps<DefiVariant> {
  /** DeFi protocol name, normalized (e.g. `'aave'`, `'ether.fi'`). */
  name: DefiSlug | (string & {}) | undefined;
}

export interface DexIconProps extends DynamicIconProps<DexVariant> {
  /** DEX name, normalized (e.g. `'uniswap'`, `'1inch'`). */
  name: DexSlug | (string & {}) | undefined;
}

export interface BridgeIconProps extends DynamicIconProps<BridgeVariant> {
  /** Bridge name, normalized (e.g. `'layerzero'`, `'hop-protocol'`). */
  name: BridgeSlug | (string & {}) | undefined;
}

export interface OracleIconProps extends DynamicIconProps<OracleVariant> {
  /** Oracle protocol name, normalized (e.g. `'pyth'`, `'RedStone'`). */
  name: OracleSlug | (string & {}) | undefined;
}

/** Lazily loads a chain icon by chain ID or slug. */
export const ChainIcon = /* @__PURE__ */ createDynamicIcon<ChainIconProps>({
  displayName: 'ChainIcon',
  resolve: resolveChain,
  imports: chainImports,
  variants: chainVariants,
  identifiers: ['chainId', 'name'],
});

/**
 * Lazily loads a coin icon by ticker symbol, or by contract address and
 * chain (with `symbol` as the fallback).
 */
export const CoinIcon = /* @__PURE__ */ createDynamicIcon<CoinIconAnyProps>({
  displayName: 'CoinIcon',
  resolve: resolveCoin,
  imports: coinImports,
  variants: coinVariants,
  identifiers: ['symbol', 'address', 'chainId', 'chain'],
});

/** Lazily loads a wallet icon by name or connector id. */
export const WalletIcon = /* @__PURE__ */ createDynamicIcon<WalletIconProps>({
  displayName: 'WalletIcon',
  resolve: props => resolveWalletSlug(props.name),
  imports: walletImports,
  variants: walletVariants,
  identifiers: ['name'],
});

/** Lazily loads an exchange icon by name. */
export const ExchangeIcon =
  /* @__PURE__ */ createDynamicIcon<ExchangeIconProps>({
    displayName: 'ExchangeIcon',
    resolve: props => resolveExchangeSlug(props.name),
    imports: exchangeImports,
    variants: exchangeVariants,
    identifiers: ['name'],
  });

/** Lazily loads a DeFi protocol icon by name. */
export const DefiIcon = /* @__PURE__ */ createDynamicIcon<DefiIconProps>({
  displayName: 'DefiIcon',
  resolve: props => resolveDefiSlug(props.name),
  imports: defiImports,
  variants: defiVariants,
  identifiers: ['name'],
});

/** Lazily loads a DEX icon by name. */
export const DexIcon = /* @__PURE__ */ createDynamicIcon<DexIconProps>({
  displayName: 'DexIcon',
  resolve: props => resolveDexSlug(props.name),
  imports: dexImports,
  variants: dexVariants,
  identifiers: ['name'],
});

/** Lazily loads a bridge icon by name. */
export const BridgeIcon = /* @__PURE__ */ createDynamicIcon<BridgeIconProps>({
  displayName: 'BridgeIcon',
  resolve: props => resolveBridgeSlug(props.name),
  imports: bridgeImports,
  variants: bridgeVariants,
  identifiers: ['name'],
});

/** Lazily loads an oracle icon by name. */
export const OracleIcon = /* @__PURE__ */ createDynamicIcon<OracleIconProps>({
  displayName: 'OracleIcon',
  resolve: props => resolveOracleSlug(props.name),
  imports: oracleImports,
  variants: oracleVariants,
  identifiers: ['name'],
});
