![](https://ginnov.github.io/littlethings/images/projects-header.jpg)

# Amiga

If it were not for the Commodore Amiga, I would have never started the career that shaped my future and self-growth. Decades later, this is where I collect the tools, source archives, tutorials, and notes from that flashback journey.

The friendlier website version is here: <https://ginnov.github.io/littlethings/amiga/index.html>.

## Standalone Repositories

Each Amiga project now lives in its own repository under [`GINNOV`](https://github.com/GINNOV):

| Repository | Purpose |
| --- | --- |
| [GINNOV/ADFinder](https://github.com/GINNOV/ADFinder) | Native macOS ADF and HDF disk image manager (built on ADFlib). |
| [GINNOV/AmigaLoginScreen](https://github.com/GINNOV/AmigaLoginScreen) | macOS droplet & CLI utility to set classic Kickstart boot screens as wallpaper/lock screen. |
| [GINNOV/AmigaPlayground](https://github.com/GINNOV/AmigaPlayground) | Native macOS 68k assembly IDE with local MLX AI assistant, compiler, and emulator integration. |
| [GINNOV/AmigaROMExplorer](https://github.com/GINNOV/AmigaROMExplorer) | Native macOS Amiga Kickstart ROM and firmware atlas with local ROM matching. |
| [GINNOV/AuDeluxe](https://github.com/GINNOV/AuDeluxe) | Native macOS player & QuickLook preview for Amiga audio formats via OpenMPT. |
| [GINNOV/IFFViewer](https://github.com/GINNOV/IFFViewer) | Modern macOS QuickLook preview extension for Amiga IFF images in Finder. |
| [GINNOV/PixDeluxe](https://github.com/GINNOV/PixDeluxe) | Native macOS IFF image manager, format inspector, and PNG batch converter. |
| [GINNOV/send2adf](https://github.com/GINNOV/send2adf) | Lightweight C CLI tool to package files and directories into bootable ADFs. |
| [GINNOV/aMiLa](https://github.com/GINNOV/aMiLa) | Amiga 68k AI fine-tuning suite, dataset corpus, and vAmigaWeb MCP server. |
| [GINNOV/amiga-tutorials](https://github.com/GINNOV/amiga-tutorials) | Amiga 68k assembly tutorials, *Total Amiga Assembler* archive, and starter project. |
| [GINNOV/swiftlibIFF](https://github.com/GINNOV/swiftlibIFF) | Swift Package wrapper setup for `libiff` and `libilbm` on macOS. |

## What Remains Here

| Folder | Purpose |
| --- | --- |
| [`Tools/releases/`](Tools/releases/) | Sparkle `appcast-*.xml` bridge feeds (pointing to each standalone repo's GitHub Releases) and legacy `changelogs.html`. |
| [`aMiLa/AmigaPlayground/tutorials/`](aMiLa/AmigaPlayground/tutorials/) | Legacy read-only tutorial mirror for Amiga Playground Build 43 and earlier. |
| [`setup_env/`](setup_env/) | Shared Amiga environment setup scripts. |
| `docker_toolchain.sh` | Helper script for the Amiga Docker toolchain. |
| `vamiga_upgrade.md` | Notes on vAmiga integration upgrades. |
| [`.github/workflows/`](../.github/workflows/) | Shared reusable GitHub Actions workflows for standalone Amiga repositories. |

## Shared CI Workflows

Standalone Amiga repositories run independently on GitHub Actions while reusing shared workflow templates hosted here:

- [`reusable-macos-xcode-ci.yml`](../.github/workflows/reusable-macos-xcode-ci.yml) — Runs Debug builds/tests and verifies Universal (`arm64` + `x86_64`) Release builds for macOS Xcode apps.
- [`reusable-macos-dmg-release.yml`](../.github/workflows/reusable-macos-dmg-release.yml) — Builds and packages native macOS Xcode apps via `distribution/build_and_package.sh`, uploads `.dmg` (and optional Sparkle `.zip`) artifacts, and optionally publishes a GitHub Release (`v<version>.<build>`).
- [`reusable-swift-package-ci.yml`](../.github/workflows/reusable-swift-package-ci.yml) — Runs optional C safety tests, `swift test`, and universal (`arm64` + `x86_64`) release builds for Swift Packages.

Repositories with specialized pipelines (such as `ADFinder`'s dual-arch offline `adflib` verification and `send2adf`'s cross-platform CMake triplet builds) keep their custom workflows locally.

## Website

The website collects the public-facing list of tools, tutorials, and things learned along the way:

<https://ginnov.github.io/littlethings/amiga/index.html>

Reach out if you have questions or cool things to share.
