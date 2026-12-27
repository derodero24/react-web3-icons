---
"react-web3-icons": minor
---

Look up coin icons by contract address (#987). `<CoinIcon>` takes `address` with `chainId` (EVM) or `chain` (a chain slug), and falls back to `symbol` for an address it does not know: `<CoinIcon chainId={8453} address="0x8335…" />`. An address without a chain is a type error. The addresses load per chain, in their own chunk. `react-web3-icons/meta` exports the same data as `COIN_ADDRESS_TO_NAME` (chain → address → coin) with the `CoinAddressChain` type. The first data is Circle's native USDC on 20 chains; more tokens follow.
