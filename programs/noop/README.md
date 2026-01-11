# TPL Noop Rust SDK

This crate provides a wrapper for invoking `tpl-noop`, which does nothing. Its primary use is circumventing log truncation when emitting application data by `invoke`-ing `spl-noop` with event data.

`tpl-noop` and this crate's itplementation are targeted towards supporting [account-compression](../..) and may be subject to change.
