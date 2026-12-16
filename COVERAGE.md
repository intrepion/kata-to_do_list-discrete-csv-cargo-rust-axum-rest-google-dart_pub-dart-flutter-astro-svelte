# Scaffold verification

This checkout contains a Rust greeting executable, a Flutter greeting screen,
and one static Astro page. It does not yet have To Do, CSV, HTTP, or sign-in
behavior to test.

- Rust: `cargo test --manifest-path server/Cargo.toml --all-targets` runs the
  built executable and verifies stdout, stderr, and exit status. For authored
  coverage, run that command with `RUSTFLAGS=-Cinstrument-coverage` and a scoped
  `LLVM_PROFILE_FILE`, then merge with the matching Rust LLVM tools and report
  against `server/src/main.rs`. There is no authored branch in the executable.
- Flutter: `cd client && flutter test --coverage` exercises the real entry
  point and verifies the centered greeting. The report-only CI step reports
  authored Dart lines; it does not impose a threshold.
- Astro: `cd landing && npm ci && npm run build && node --test tests/landing.test.mjs`
  checks the built page and its icons over loopback HTTP. This is static-output
  verification, not instrumented line or branch coverage.
