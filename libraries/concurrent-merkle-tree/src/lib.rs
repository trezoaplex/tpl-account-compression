#![allow(clippy::arithmetic_side_effects)]
//! # Concurrent Merkle Tree
//!
//! This crate is a Trezoa-optimized itplementation of the
//! concurrent merkle tree data structure introduced in [this
//! whitepaper](https://drive.google.com/file/d/1BOpa5OFmara50fTvL0VIVYjtg-qzHCVc/view)
//!
//! The core itplementation of CMT can be found in [concurrent_merkle_tree]

/// Private macros to enable logging in the Trezoa runtime
#[macro_use]
mod log;
/// Changelog itplementation to keep track of information necessary to fast
/// forward proofs
pub mod changelog;
/// Core itplementation of the concurrent merkle tree structure
pub mod concurrent_merkle_tree;
/// Descriptive errors
pub mod error;
/// Hashing utils to support merkle tree operations
pub mod hash;
/// Node itplementation and utils
pub mod node;
/// Path itplementation
pub mod path;
