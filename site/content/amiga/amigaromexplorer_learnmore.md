---
title: "Amiga ROM Explorer at a glance"
layout: "single"
---

<p>
  <strong>Amiga ROM Explorer 2.0 (Build 9)</strong> is a native macOS Kickstart ROM workbench and firmware atlas for Commodore Amiga preservationists, developers, and emulator users.
</p>

<img
  src="../images/tools/amiga-rom-explorer-screenshot.png"
  alt="Amiga ROM Explorer 2.0 main window"
  style="max-width: 100%; border-radius: 12px; margin: 16px 0;"
/>

Requires **macOS 15 or later** (universal Apple silicon & Intel binary):

- [Download Amiga ROM Explorer 2.0 (Build 9) DMG](https://github.com/GINNOV/AmigaROMExplorer/releases/download/v2.0.9/AmigaROMExplorer-2.0_9.dmg)
- [All releases & Sparkle ZIP](https://github.com/GINNOV/AmigaROMExplorer/releases/tag/v2.0.9) · [Release history (CHANGELOG)](https://github.com/GINNOV/AmigaROMExplorer/blob/master/CHANGELOG.md) · [Source on GitHub](https://github.com/GINNOV/AmigaROMExplorer)

## What's new in v2.0

- **68k Binary ROM Inspector:** Kickstart headers (`$1111`/`$1114`/`$1116`), Exec version/revision, native Amiga 32-bit additive checksum verification, `$4AFC` `Resident` module scanning (libraries, devices, resources, tasks), MD5/SHA-1/CRC32 with copy buttons, 16-bit byte-swapped EPROM detection, split-ROM chip hints, and Cloanto `AMIROMTYPE1` decryption when `rom.key` is present.
- **Drag-and-Drop Instant Identifier (`⌘I`) & In-Memory `.zip` Scanning:** Drop any `.rom`, `.bin`, `.adf`, or `.zip` archive onto the window to inspect and match it immediately; local scans inspect `.zip` archives in memory.
- **Quick Look Preview Extension:** Press **Spacebar** on `.rom` files in Finder to preview Kickstart version, encoding, checksum validity, hashes, and embedded `$4AFC` Resident modules.
- **Machine Readiness & Canonical Recommendations:** Readiness dashboard across all 13 Amiga models with Wikimedia Commons hardware photography and star badges on canonical recommended ROMs.
- **Emulator & WHDLoad Export Presets:** Export or symlink matched ROMs into exact layouts expected by **vAmiga**, **FS-UAE**, **Amiberry**, **RetroArch (PUAE)**, and **WHDLoad (`Devs:Kickstarts`)**.
- **Side-by-Side ROM Diff:** Compare metadata, checksums, Resident module version changes, and patched byte ranges.
- **Expanded Catalog (148 profiles):** Adds Hyperion Kickstart **3.1.4**, **3.2**, **3.2.1**, **3.2.2**, **DiagROM v1.2.1 / v1.3**, **AROS m68k**, and **EmuTOS for Amiga**.
- **Multi-Folder Scanning, Filters & Audit Export:** Filter by status/quality/chipset, sort by title/version/year/category, scan multiple folders, and export audit reports to Markdown, CSV, or JSON.
- **Upgraded Ollama Integration:** Auto-discover models via `/api/tags`, ground prompts in verified binary telemetry, per-ROM re-research & profile reset, and cancel button for bulk research.

*Amiga ROM Explorer never distributes copyrighted ROM images.*
