---
---

Internal: the generated `react-web3-icons/manifest` module writes its catalog as one array per category, so TypeScript can still type-check it as the icon count grows. `ICON_MANIFEST` and its types are unchanged.
