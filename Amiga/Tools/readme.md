# 🕹️ Amiga Tools for macOS

Each Amiga tool now lives in its own standalone GitHub repository under [`GINNOV`](https://github.com/GINNOV).

Live interactive showcases, details, and video demos live on the **[Amiga Dev Hub](https://ginnov.github.io/littlethings/amiga/index.html)**.

---

## 📂 Standalone Repositories

| Project | Type | Description | Links |
| :--- | :--- | :--- | :--- |
| **[ADFinder](https://github.com/GINNOV/ADFinder)** | macOS App | The ultimate ADF/HDF manager and disk manipulator for macOS. | [README](https://github.com/GINNOV/ADFinder/blob/master/readme.md) · [Releases](https://github.com/GINNOV/ADFinder/releases) |
| **[AmigaLoginScreen](https://github.com/GINNOV/AmigaLoginScreen)** | macOS Droplet / CLI | Formats and sets classic Amiga Kickstart boot screens as wallpaper and lock screen. | [README](https://github.com/GINNOV/AmigaLoginScreen/blob/master/README.md) · [Releases](https://github.com/GINNOV/AmigaLoginScreen/releases) |
| **[AmigaPlayground](https://github.com/GINNOV/AmigaPlayground)** | macOS App | 68k assembly workspace with local MLX AI assistant, compiler, and emulator integration. | [README](https://github.com/GINNOV/AmigaPlayground/blob/master/README.md) · [Releases](https://github.com/GINNOV/AmigaPlayground/releases) |
| **[AmigaROMExplorer](https://github.com/GINNOV/AmigaROMExplorer)** | macOS App | Comprehensive Amiga ROM & firmware atlas with local ROM matching. | [Repo](https://github.com/GINNOV/AmigaROMExplorer) · [Releases](https://github.com/GINNOV/AmigaROMExplorer/releases) |
| **[AuDeluxe](https://github.com/GINNOV/AuDeluxe)** | macOS App / QuickLook | Modern player & QuickLook preview for Amiga audio formats (MOD, etc.) via OpenMPT. | [README](https://github.com/GINNOV/AuDeluxe/blob/master/README.md) · [Releases](https://github.com/GINNOV/AuDeluxe/releases) |
| **[IFFViewer](https://github.com/GINNOV/IFFViewer)** | QuickLook Plugin | Modern macOS QuickLook preview extension for Amiga IFF images in Finder. | [Changelog](https://github.com/GINNOV/IFFViewer/blob/master/CHANGELOG.md) · [Releases](https://github.com/GINNOV/IFFViewer/releases) |
| **[PixDeluxe](https://github.com/GINNOV/PixDeluxe)** | macOS App | IFF image manager, format inspector, and PNG batch converter. | [README](https://github.com/GINNOV/PixDeluxe/blob/master/readme.md) · [Releases](https://github.com/GINNOV/PixDeluxe/releases) |
| **[send2adf](https://github.com/GINNOV/send2adf)** | C CLI Utility | Lightweight terminal tool to dynamically package files or directories into bootable ADFs. | [README](https://github.com/GINNOV/send2adf/blob/master/README.md) · [Releases](https://github.com/GINNOV/send2adf/releases) |

---

## 📦 Update Bridges & Temporary Releases

Sparkle `appcast-*.xml` bridge feeds and temporary `.dmg` / `.zip` installers remain in [`./releases/`](./releases/) until the initial GitHub Releases are uploaded to each standalone repository:

👉 **[Browse Releases & Bridge Feeds](./releases/readme.md)**

> [!TIP]
> Most builds are Universal Binaries (`arm64` Apple Silicon + `x86_64` Intel Macs). For instructions on removing macOS quarantine on first launch, see the [Quarantine Guide](https://ginnov.github.io/littlethings/amiga/index.html#remove-quarantine).

---

## 🧪 Testing Notes

Amiga-side code and disk outputs are verified using [vAmiga](https://dirkwhoffmann.github.io/vAmiga/), [FS-UAE](https://fs-uae.net/), and real Amiga 1200 / 500 hardware.
