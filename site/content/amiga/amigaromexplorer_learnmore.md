---
title: "Amiga ROM Explorer at a glance"
layout: "single"
---

<p>
  <strong>Amiga ROM Explorer 3.0 (Build 10)</strong> is a native macOS Kickstart ROM workbench, firmware atlas, EPROM prep tool, IPS/BPS patcher, and custom 512 KB / 1 MB Kickstart builder for Commodore Amiga preservationists, retro-hardware owners, and emulator users.
</p>

<img
  src="../images/tools/amiga-rom-explorer-screenshot.png"
  alt="Amiga ROM Explorer 3.0 main window"
  style="max-width: 100%; border-radius: 12px; margin: 16px 0;"
/>

Requires **macOS 15 or later** (universal Apple silicon & Intel binary):

- [Download Amiga ROM Explorer 3.0 (Build 10) DMG](https://github.com/GINNOV/AmigaROMExplorer/releases/download/v3.0.10/AmigaROMExplorer-3.0_10.dmg)
- **[Read the User Guide & 9 Practical Recipes](amigaromexplorer_guide.html)**
- [All releases & Sparkle ZIP](https://github.com/GINNOV/AmigaROMExplorer/releases/tag/v3.0.10) · [Release history (CHANGELOG)](https://github.com/GINNOV/AmigaROMExplorer/blob/master/CHANGELOG.md) · [Source on GitHub](https://github.com/GINNOV/AmigaROMExplorer)

## What's new in v3.0

- **ROM Workshop (`⌘E`) — EPROM Prep:** Repair native Amiga 32-bit checksums, 16-bit byte-swap for XGecu/TL866 programmers, double 256 KB → 512 KB (`27C400`/`27C4096`), split 32-bit Kickstarts into `HI (U6A)` + `LO (U6B)` chips, join them back together, and decrypt Cloanto `AMIROMTYPE1` ROMs with your `rom.key`.
- **IPS & BPS Patcher + Bounded String / Hex Editor:** Apply `.ips` (including RLE) and `.bps` (`BPS1` with full CRC32 verification) patches, export `.ips` deltas, edit ASCII strings strictly in-place with a live byte budget, patch hex bytes, Undo/Redo, and review a live byte-level diff.
- **AmigaDOS Hunk Relocator & Custom Kickstart Builder:** Extract or non-destructively strip base `$4AFC` Resident modules, inject & relocate AmigaDOS hunk binaries (`HUNK_RELOC32` / `HUNK_RELOC32SHORT`), build **256 KB (`$FC0000`)**, **512 KB (`$F80000`)**, or **1 MB Extended (`$E00000 + $F80000`)** ROMs with live capacity gauge & pre-flight checks, and test-launch directly in **vAmiga**, **FS-UAE**, or **Amiberry**.
- **User Guide & 9 Practical Recipes:** Intro to why you would build a custom Amiga ROM, plus easy-to-follow walkthroughs for burning A500 Kickstart 1.3 EPROMs, splitting A1200 `U6A`/`U6B` chips, decrypting Cloanto ROMs, applying/creating patches, building a 1 MB extended Kickstart, one-click WHDLoad/emulator setup, and recoloring/altering the Kickstart 1.3 hand-and-disk boot screen.

## Highlights from v2.0

- **68k Binary ROM Inspector & Finder Quick Look:** Kickstart headers (`$1111`/`$1114`/`$1116`), native checksum verification, `$4AFC` Resident scanning, drag-and-drop identification (`⌘I`), in-memory `.zip` scanning, and Spacebar previews in Finder.
- **148 Researched Profiles & Machine Readiness:** Includes Hyperion Kickstart `3.1.4`–`3.2.2`, `DiagROM`, `AROS m68k`, `EmuTOS`, Wikimedia Commons hardware photography, and canonical ROM checklists across all 13 Amiga models.
- **Emulator & WHDLoad Export + Upgraded Ollama:** Export/symlink presets for `vAmiga`, `FS-UAE`, `Amiberry`, `RetroArch (PUAE)`, and `WHDLoad`; Markdown/CSV/JSON audit export; Ollama `/api/tags` model discovery & binary-grounded prompts.

*Amiga ROM Explorer never distributes copyrighted ROM images.*
