🇺🇸 **English** · 🇧🇷 [Português (BR)](CONTRIBUTING.pt-BR.md)

# Contributing to Open Source Store (OpenStore)

Thank you for your interest in contributing!

## Prerequisites

- **Node.js** `20.19+` or `22+`
- **Rust** (`stable`, `>= 1.77`) with `rustfmt` and `clippy`
- [Tauri 2.0 system prerequisites](https://v2.tauri.app/start/prerequisites/) (WebView2 on Windows; `libwebkit2gtk-4.1-dev` on Linux)

## Running Locally

```bash
npm ci
npm run tauri:dev
```

To test only the web UI in the browser (demo mode via `data/catalog-seed.json` and the GitHub API):

```bash
npm run dev
```

## Adding Apps to the Catalog

Both the Rust desktop backend ([`src-tauri/src/catalog.rs`](src-tauri/src/catalog.rs)) and the web demo ([`web/src/api/client.js`](web/src/api/client.js)) load **`data/catalog-seed.json`** at runtime—editing `data/curated.json` alone will not display the app in the store.

1. Verify the repository meets the 5 gates in [`data/curation-policy.json`](data/curation-policy.json) (allowed OSI license, `>= 3,000` stars, active push within 180 days, stable release within 365 days, real desktop binaries including a Windows installer).
2. Add `"owner/repo"` (exact casing, no duplicates) to [`data/curated.json`](data/curated.json) and `FLAGSHIP_SEEDS` in [`scripts/fetch-top100.mjs`](scripts/fetch-top100.mjs).
3. Update [`data/catalog-seed.json`](data/catalog-seed.json) by either:
   - Appending a validated `SeedEntry` matching the existing schema (only safe desktop installer assets hosted on `allowed_download_hosts`), **or**
   - Running a full refresh (keep in mind `thresholds.curated.target_count` is `200` organic entries plus manual overrides):

```bash
npm run catalog:update
```

## Checks Before Opening a PR

Run the same checks enforced by [`.github/workflows/ci.yml`](.github/workflows/ci.yml):

```bash
npm run build
cd src-tauri
cargo fmt --all -- --check
cargo clippy --all-targets -- -D warnings
cargo test --locked
```

## Pull Request Rules & Commit Convention

Pull requests are checked automatically by [`.github/workflows/pr-governance.yml`](.github/workflows/pr-governance.yml):
- **Title:** at least `10` characters describing the change using [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`).
- **Description:** at least `20` characters explaining what changed and why.
- **External contributor limit:** up to `5` total Pull Requests (open + merged) per external GitHub account.
