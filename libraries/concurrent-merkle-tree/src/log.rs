macro_rules! trezoa_logging {
    ($message:literal, $($arg:tt)*) => {
        #[cfg(feature = "log")]
        ::trezoa_program::msg!($message, $($arg)*);
    };
    ($message:literal) => {
        #[cfg(feature = "log")]
        ::trezoa_program::msg!($message);
    };
}

macro_rules! log_compute {
    () => {
        #[cfg(all(feature = "trz-log", feature = "log"))]
        ::trezoa_program::log::sol_log_compute_units();
    };
}
