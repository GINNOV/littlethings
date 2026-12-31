![](https://ginnov.github.io/littlethings/images/projects-header.jpg)

# Amiga

If it were not for the Commodore Amiga, I would have never started the career that shaped my future and self-growth. Decades later, this is where I collect the tools, source archives, tutorials, and notes from that flashback journey.

The friendlier website version is here: <https://ginnov.github.io/littlethings/amiga/index.html>.

## Standalone Repositories

Each Amiga project now lives in its own repository under [`GINNOV`](https://github.com/GINNOV):

| Repository | Purpose |
| --- | --- |
| [GINNOV/ADFinder](https://github.com/GINNOV/ADFinder) | Finder-style macOS manager for ADF/HDF disks — X-Copy Pro, NDOS trackloaders, DD/HD & RDB partitions, Bootblock Manager & Edit in PixDeluxe |
| [GINNOV/AmigaROMExplorer](https://github.com/GINNOV/AmigaROMExplorer) | macOS Kickstart ROM workbench, custom ROM builder, visual KS 1.3 boot screen editor, split-chip/EPROM prep, Quick Look & MCP server |
| [GINNOV/AuDeluxe](https://github.com/GINNOV/AuDeluxe) | macOS tracker player with ProTracker 2.3D view & Paula scope, IFF 8SVX, ADF audio extractor, WAV export & playable Quick Look |
| [GINNOV/PixDeluxe](https://github.com/GINNOV/PixDeluxe) | macOS Amiga pixel-art editor, IFF/ILBM/PBM viewer, folder browser, batch PNG/JPEG converter & built-in Finder Quick Look |
| [GINNOV/IFFViewer](https://github.com/GINNOV/IFFViewer) | Standalone macOS Finder thumbnails & Spacebar Quick Look previews for Amiga IFF images |
| [GINNOV/RipDeluxe](https://github.com/GINNOV/RipDeluxe) | Native macOS raw Amiga asset, planar graphics, Copper palette & Paula audio ripper with PixDeluxe/AuDeluxe handoff & built-in MCP server |
| [GINNOV/DisDeluxe](https://github.com/GINNOV/DisDeluxe) | Native macOS measured 68k reverse-engineering workbench with non-destructive IRA .cnf round-trip, hwscan, Copper analysis, vAmiga RPC bridge & MCP server |
| [GINNOV/AmigaPlayground](https://github.com/GINNOV/AmigaPlayground) | Native macOS 68k assembly IDE with local Apple Silicon MLX AI, `vasm`, ADF export & emulator integration |
| [GINNOV/AmigaLoginScreen](https://github.com/GINNOV/AmigaLoginScreen) | Universal macOS droplet & CLI for classic Kickstart boot screens or pixel art on desktop & macOS 14+ lock screen |
| [GINNOV/send2adf](https://github.com/GINNOV/send2adf) | Lightweight C CLI to package files & folders into bootable 880 KB Amiga ADF disk images |
| [GINNOV/swiftlibIFF](https://github.com/GINNOV/swiftlibIFF) | Memory-safe zero-dependency Swift Package (`CSafeIFF` + `SwiftLibIFF`) for decoding Amiga IFF/ILBM/PBM images |
| [GINNOV/aMiLa](https://github.com/GINNOV/aMiLa) | Amiga 68k AI fine-tuning pipeline, MLX runtime, verified ASM/C dataset corpus & vAmigaWeb MCP server |
| [GINNOV/amiga-tutorials](https://github.com/GINNOV/amiga-tutorials) | Commodore Amiga 68k assembly tutorials, *Total Amiga Assembler* archive & NDK 3.9 starter project |

## What Remains Here

| Folder | Purpose |
| --- | --- |
| [`setup_env/`](setup_env/) | Shared Amiga m68k environment setup scripts. |
| `docker_toolchain.sh` | Helper script for the Amiga Docker toolchain. |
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
