---
title: "Amiga ROM Explorer at a glance"
layout: "single"
slideshow: true
---

<p>
  <strong>Amiga ROM Explorer 3.2.2 (Build 14)</strong> is a native macOS Kickstart ROM workbench, firmware atlas, EPROM prep tool, IPS/BPS patcher, visual Kickstart 1.3 boot screen editor, built-in MCP server for AI agents, and custom 512 KB / 1 MB Kickstart builder for Commodore Amiga preservationists, retro-hardware owners, and emulator users.
</p>

<div class="slideshow-container" data-source="../images/slideshow/amigaromexplorer">
  <div class="slide">
    <img
      src=""
      alt="Slideshow Image"
      class="slide-image"
      id="slideImage"
    />
    <div class="slide-description" id="slideDescription"></div>
  </div>

  <a class="slide-prev" id="prevBtn">&#10094;</a>
  <a class="slide-next" id="nextBtn">&#10095;</a>
</div>

<div class="slide-controls">
  <button id="playPauseBtn" class="project-button learn-button">
    <i class="fas fa-pause"></i><span>Pause</span>
  </button>
</div>

Requires **macOS 15 or later** (universal Apple silicon & Intel binary):

- [Download Amiga ROM Explorer 3.2.2 (Build 14) DMG](https://github.com/GINNOV/AmigaROMExplorer/releases/download/v3.2.2.14/AmigaROMExplorer-3.2.2_14.dmg)
- **[Read the User Guide & 9 Practical Recipes](amigaromexplorer_guide.html)**
- [All releases & Sparkle ZIP](https://github.com/GINNOV/AmigaROMExplorer/releases/tag/v3.2.2.14) · [Release history (CHANGELOG)](https://github.com/GINNOV/AmigaROMExplorer/blob/master/CHANGELOG.md) · [Source on GitHub](https://github.com/GINNOV/AmigaROMExplorer)

## What's new in v3.2.2

- **Binary-Aware Split-Chip & Variant Scanning:** Automatically pairs `EVEN`/`ODD` (`HI`/`LO`, `U6A`/`U6B`, `ROM0`/`ROM1`) 16-bit chips to match combined catalog ROMs, plus alternate MD5 matching for byte-swapped, doubled 512 KB (`27C400`), and Cloanto-decrypted dumps.
- **Valid ROMs Not in Catalog & One-Click Inspect:** Valid unlisted/experimental/patched Kickstarts and split chips appear cleanly in green with detected version, size, and checksum status plus **Inspect** buttons.
- **Segmented Picker Polish:** Removed the stray `"Settings Section"` label and hid redundant labels on segmented pickers across the app.

## What's new in v3.2.1

- **Modal ROM Workshop Dialog:** **ROM Workshop** now opens in its own spacious modal dialog (`980×680` min / `1080×740` ideal) with **Done** (`Esc`) so browsing and editing never collide, and preserves your active view when closed.
- **Hardware Readiness Navigation Fix:** Selecting a ROM in the list while viewing **Hardware Readiness** now immediately displays that ROM's details.

## What's new in v3.2

- **Interactive Welcome Dashboard & Modal 3-Tab Settings:** Clickable 8-card launchpad straight into every tool (plus upgraded Setup Wizard & About), and a modal Settings sheet (`⌘,`) organized into **Library**, **Ollama AI**, and **MCP Server** tabs.
- **Built-In Headless Stdio MCP Server (`--mcp-server`):** Connect Claude Desktop, Cursor, Codex, or Antigravity with zero Dock icon or background daemon. Exposes **9 tools** (`search_catalog`, `inspect_rom`, `scan_library`, `hardware_readiness`, `compare_roms`, `save_research_profile`, `prep_eprom`, `patch_rom`, `kickstart13_boot_screen`), copyable JSON/Codex setup snippets, and a live handshake tester.
- **Space-Efficient Ollama Default:** Switched recommended local model to **`qwen2.5:1.5b` (~986 MB)** and hardened JSON decoding for compact 1B–1.5B models.
- **Improved ROM Folder & Archive Scanning:** Scans `.adf` and WHDLoad machine suffixes (`.a500`–`.a4000t`, `.cd32`, `.cdtv`) inside `.zip` archives, fixes macOS skipping `Encrypted-Needs-rom.key` folders as Keynote `.key` bundles, deduplicates loose + zipped copies, and adds missing bootable beta `.adf` MD5s.

## Highlights from v3.1

- **Visual Kickstart 1.3 Boot Screen Palette & Vector Editor (`ROM Workshop → Boot Screen`):** Pixel-accurate live **320×200** preview of the classic Kickstart 1.3 (`r34.005`) hand-and-disk screen (supports 256 KB ROMs and doubled 512 KB `27C400` images, automatically mirroring edits across both halves).
- **4-Color 12-bit `$0RGB` Palette Editor & Presets:** Native macOS color pickers, `R`/`G`/`B` nibble steppers (`0`–`F`), coalesced Undo/Redo, and one-click presets (**Original**, **Midnight Dark**, **Amber CRT**, **Phosphor Green**, **Synthwave**, **WB 2.x Grey**).
- **Interactive Vector & Flood-Fill Canvas + SVG Round-Trip:** Drag vertices/seeds, draw polyline strokes, place flood-fill seeds, toggle **Nodes**, **Text Layer**, and **4:3 CRT** aspect ratio, monitor live **412 B Vector / 310 B Bitmap** budgets, **Export SVG… / Import SVG…** (Inkscape / `AmigaBootLogo` compatible), and share themes legally via **Export .ips Patch…**.

## Highlights from v3.0

- **ROM Workshop (`⌘E`) — EPROM Prep:** Repair native Amiga 32-bit checksums, 16-bit byte-swap for XGecu/TL866 programmers, double 256 KB → 512 KB (`27C400`/`27C4096`), split 32-bit Kickstarts into `HI (U6A)` + `LO (U6B)` chips, join them back together, and decrypt Cloanto `AMIROMTYPE1` ROMs with your `rom.key`.
- **IPS & BPS Patcher + Bounded String / Hex Editor:** Apply `.ips` (including RLE) and `.bps` (`BPS1` with full CRC32 verification) patches, export `.ips` deltas, edit ASCII strings strictly in-place with a live byte budget, patch hex bytes, Undo/Redo, and review a live byte-level diff.
- **AmigaDOS Hunk Relocator & Custom Kickstart Builder:** Extract or non-destructively strip base `$4AFC` Resident modules, inject & relocate AmigaDOS hunk binaries (`HUNK_RELOC32` / `HUNK_RELOC32SHORT`), build **256 KB (`$FC0000`)**, **512 KB (`$F80000`)**, or **1 MB Extended (`$E00000 + $F80000`)** ROMs with live capacity gauge & pre-flight checks, and test-launch directly in **vAmiga**, **FS-UAE**, or **Amiberry**.
- **User Guide & 9 Practical Recipes:** Intro to why you would build a custom Amiga ROM, plus easy-to-follow walkthroughs for burning A500 Kickstart 1.3 EPROMs, splitting A1200 `U6A`/`U6B` chips, decrypting Cloanto ROMs, applying/creating patches, building a 1 MB extended Kickstart, one-click WHDLoad/emulator setup, and recoloring/altering the Kickstart 1.3 hand-and-disk boot screen.

## Highlights from v2.0

- **68k Binary ROM Inspector & Finder Quick Look:** Kickstart headers (`$1111`/`$1114`/`$1116`), native checksum verification, `$4AFC` Resident scanning, drag-and-drop identification (`⌘I`), in-memory `.zip` scanning, and Spacebar previews in Finder.
- **148 Researched Profiles & Machine Readiness:** Includes Hyperion Kickstart `3.1.4`–`3.2.2`, `DiagROM`, `AROS m68k`, `EmuTOS`, Wikimedia Commons hardware photography, and canonical ROM checklists across all 13 Amiga models.
- **Emulator & WHDLoad Export + Upgraded Ollama:** Export/symlink presets for `vAmiga`, `FS-UAE`, `Amiberry`, `RetroArch (PUAE)`, and `WHDLoad`; Markdown/CSV/JSON audit export; Ollama `/api/tags` model discovery & binary-grounded prompts.

*Amiga ROM Explorer never distributes copyrighted ROM images.*
