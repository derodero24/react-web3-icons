// Source: re-export of Chainlink — see src/devtool/Chainlink.tsx
// Source: https://docs.chain.link/resources/link-token-contracts (Chainlink's list of LINK token contracts; checked 2026-12-27)
// Addresses: the mainnet LINK contracts on Chainlink's list, for the chains with a chain icon. Fantom's LINK is left out: chain ID 250 resolves to Sonic, so a Fantom address would land in Sonic's table. On BNB Smart Chain and Polygon the list gives the ERC-677 LINK that Chainlink services require; the bridged ERC-20 LINK that CoinGecko lists there (Binance-Peg, Polygon PoS) is left out like other bridged tokens, so scripts/check-addresses.ts reports these two
export {
  Chainlink as Link,
  ChainlinkMono as LinkMono,
} from '../devtool/Chainlink';
