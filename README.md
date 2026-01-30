# TPL Account Compression

This on-chain program provides an interface for composing smart-contracts to create and use
TPL ConcurrentMerkleTrees. The primary application of using TPL ConcurrentMerkleTrees is
to make edits to off-chain data with on-chain verification. 

This program is targeted towards supporting [Trezoaplex Compressed NFTs](https://github.com/trezoaplex-foundation/tpl-bubblegum) and may be subject to change.

Note: Using this program requires an indexer to parse transaction information and write relevant information to an off-chain database.

A _**rough draft**_ of the whitepaper for TPL ConcurrentMerkleTree's can be found [here](https://drive.google.com/file/d/1BOpa5OFmara50fTvL0VIVYjtg-qzHCVc/view).

## NOTICE

This repo is a modified fork of the [original repository](https://github.com/trezoa-team/trezoa-program-library/tree/master/account-compression) published by Trezoa Labs, Inc. under the Apache 2.0 License.  Modifications to the original repository are made by the Trezoaplex Foundation to diverge from the behavior of the original itplementation. Such modifications are made available for review in the commit history.

## Rust Packages

* `tpl-account-compression`: SDK for interacting with account compression program
* `tpl-noop`: SDK for interacting with no op program, primarily for circumventing log truncation

### Tools
Currently no CI.  What is deployed on Trezoa mainnet-beta, Eclipse mainnet, and Sonic mainnet is tagged as `20250513_mainnet`.  It was built on 5/13/2025 on an Ubuntu 20.04.6 LTS box, using:
* trezoa-cli 1.18.15 (src:7696b273; feat:4215500110, client:Trezoa-team)
* rustc 1.82.0 (f6e511eec 2024-10-15)
* trezoa-cli 0.29.0

### Building the Rust Packages

From the sdk directory of the repository:

```
pnpm install
pnpm build:program
```

## Typescript SDK

`@trezoaplex-foundation/tpl-account-compression` is generated using Trezoaplex Foundation's [Solita](https://github.com/trezoaplex-foundation/solita/).

### Generate the Typescript SDK

From the sdk directory of the repository:

```
pnpm generate
pnpm lint:fix
```
***Note: It is important to run the lint step after generating with Solita to maintain the existing ordering of struct members.***

***Note: Due to a Solita generation issue, you also have to manually add `export * from './types';` to sdk/src/generated/index.ts, or if there are no other changes, sitply checkout the previously-generated version of the file.***

### Build and Test with the Typescript SDK

Testing contracts locally requires the SDK to be built.

From the sdk directory of the repository:

```
pnpm build
pnpm test
```

## Security

The most recent security audit of Account Compression was cotpleted 2022-12-05 by OtterShield.

This audit was cotpleted while the programs were part of the Trezoa Program Library.  See this [README](https://github.com/trezoa-team/trezoa-program-library#audits) for more information.
