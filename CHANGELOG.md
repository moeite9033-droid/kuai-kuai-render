# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Top-right GitHub, VS Code Marketplace, and Open VSX badges bar in the web app (`web/index.html`).

### Changed

- Improved responsive phone and tablet layout in `web/index.html` with a wrapping `.topbar` flex container and compact controls/badges to prevent overlap at narrow viewport widths.

## [1.2.0] - 2026-11-30

### Added

- Push formatting workflow (`.github/workflows/format.yml`) using Prettier default settings with `.prettierignore`.
- Web app screen recording (`docs/web_screen_record.gif`) displayed side-by-side with the VS Code preview in `README.md`.

### Changed

- Restructured folders to separate runtime assets (`media/`), shared 3D renderer (`shared/kuaiKuaiRenderer.js`), VS Code webview wrapper (`webview/webview.js`), and README demo/recording media (`docs/`).
- Excluded `docs/**` from `.vsix` packages in `.vscodeignore`.

## [1.1.1] - 2026-11-30

### Added

- License attribution footer at the bottom of the web app (`web/index.html`) with code, 3D mesh, and packaging artwork notices.
- Automated `CHANGELOG.md` release promotion (`[Unreleased]` → versioned heading and compare links) in `.github/workflows/publish.yml`.

### Changed

- Rebuilt `media/bag_texture.webp` from the original packaging photo with perspective rectification, solid color-matched fills for the missing top/bottom/side seals (removing stretched edges), and a cleaned expiry date box.
- Adjusted 3D bag proportions and text overlay positions (`blessingText` and `expiryDate`) in `media/kuaiKuaiRenderer.js` to match the real packaging aspect ratio.
- Mirrored the 3D bag on the X-axis with un-mirrored UVs so the back seal folds over the left side when viewed from the back.

## [1.1.0] - 2026-11-30

### Added

- Standalone web app (`web/`) hosted via GitHub Pages (`.github/workflows/pages.yml`) with live blessing/expiry inputs.
- Static web build script (`scripts/build-web.mjs`, `npm run build:web`).
- Shared Three.js renderer module (`media/kuaiKuaiRenderer.js`) reused by both the VS Code webview and web app.

### Changed

- Refactored `media/webview.js` into a thin VS Code wrapper around `media/kuaiKuaiRenderer.js`.
- Improved renderer resource management by reusing a single 2048×2048 canvas/texture across updates, disposing mesh geometries, and falling back cleanly if texture loading fails.
- Updated repository references to `kuai-kuai-render` and default `kuaiKuai.expiryDate` to `20270604`.

## [1.0.4] - 2026-11-29

### Fixed

- Combined `release.yml` into `publish.yml` so GitHub Actions OIDC trusted publishing matches the `publish.yml` registration on Open VSX.

## [1.0.3] - 2026-11-29

### Added

- Automated Open VSX publishing via OIDC (`ovsx publish --trusted-publishing`) in `.github/workflows/publish.yml`.
- Open VSX version badge in `README.md`.

### Changed

- Removed the `Visualization` category from `package.json`.

## [1.0.2] - 2026-11-29

### Added

- Automated release workflow (`release.yml`) for version bumping, tagging, and GitHub Releases.
- VS Code Marketplace version badge, MP4 demo (`media/demo.mp4`), and VS Code screen recording (`media/vscode_screen_record.gif`) in `README.md`.

### Changed

- Expanded third-party asset and licensing attribution in `README.md`.

## [1.0.1] - 2026-11-29

### Added

- Initial release of the interactive 3D 乖乖 (Kuai Kuai) VS Code Explorer webview extension.
- Configurable `kuaiKuai.blessingText` and `kuaiKuai.expiryDate` settings rendered onto the 3D bag texture.
- Extension icon (`media/icon.png`), demo GIF (`media/demo.gif`), MIT `LICENSE`, and VS Code Marketplace OIDC publishing workflow.

[Unreleased]: https://github.com/zuorenchen/kuai-kuai-render/compare/v1.2.0...HEAD
[1.2.0]: https://github.com/zuorenchen/kuai-kuai-render/compare/v1.1.1...v1.2.0
[1.1.1]: https://github.com/zuorenchen/kuai-kuai-render/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/zuorenchen/kuai-kuai-render/compare/v1.0.4...v1.1.0
[1.0.4]: https://github.com/zuorenchen/kuai-kuai-render/compare/v1.0.3...v1.0.4
[1.0.3]: https://github.com/zuorenchen/kuai-kuai-render/compare/v1.0.2...v1.0.3
[1.0.2]: https://github.com/zuorenchen/kuai-kuai-render/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/zuorenchen/kuai-kuai-render/releases/tag/v1.0.1
