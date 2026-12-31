---
title: "DisDeluxe at a glance"
layout: "single"
slideshow: true
---

<p>
  <strong>DisDeluxe 1.0.0 (Build 1)</strong> is a native macOS measured Motorola 68000 reverse-engineering workbench for the Commodore Amiga — combining non-destructive config-driven round-trip disassembly (IRA <code>.cnf</code> / <em>Aira Force</em> style) with bit-exact <code>vasmm68k_mot -no-opt</code> verification, semantic anchors, transitive <code>hwscan</code>, Copper analysis, live vAmiga RPC debugging, and RAM diffing.
</p>

<div class="slideshow-container" data-source="../images/slideshow/disdeluxe">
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

Requires **macOS 15 or later** (universal Apple silicon &amp; Intel binary):

- [Download DisDeluxe 1.0.0 (Build 1) DMG](https://github.com/GINNOV/DisDeluxe/releases/download/v1.0.0.1/DisDeluxe-1.0.0_1.dmg)
- [All releases &amp; Sparkle ZIP](https://github.com/GINNOV/DisDeluxe/releases/tag/v1.0.0.1) · [Release history (CHANGELOG)](https://github.com/GINNOV/DisDeluxe/blob/main/CHANGELOG.md) · [Source on GitHub](https://github.com/GINNOV/DisDeluxe)

## Key Capabilities

- **Multi-Format Amiga Inputs:** Opens `.adf` disk images (DD/HD bootblock checksum, OFS/FFS traversal, per-track Shannon entropy, mirrored-track detector, NDOS slicing), AmigaDOS `HUNK` executables (`RELOC32`/`RELOC32SHORT`/`SYMBOL`), raw load-at-address binaries with embedded signature scanning (`FORM`, `HUNK`, `$44894489`, packers), AREK `bpstate` snapshots, and uncompressed UAE `.uss` snapshots.
- **Non-Destructive Config &amp; Bit-Exact Round-Trip:** Stores all annotations inside a `.disdeluxe` JSON bundle with two-way IRA `.cnf` import/export. Reclassifying ranges between Code, Data, Text, Jump Table, Copper List, Struct, or Embedded Hunk never deletes labels, comments, or banners. One-click `vasmm68k_mot -no-opt` verification (`⌘B`) maps any byte mismatch straight to the offending source line.
- **Auto-Labeling &amp; Semantic Anchors:** Annotates `$DFF000..$DFF1FF` (including odd-byte accesses like `INTREQR+1`), CIA-A/B registers, and Kickstart LVOs with per-block constant address-register tracking (`lea $dff000,a5`). One-click semantic anchor index jumps straight to `VPOSR` PAL/NTSC detection, `VHPOSR` RNG, Paula audio drivers, `COPxLC` setup, `CLXDAT` collisions, input polling, Blitter, disk sync words, and OS calls.
- **Transitive `hwscan`, Call Graph &amp; Copper Analyzer:** Propagates hardware boundaries across the call graph (`Pure RAM` vs Blitter/Copper/Paula/Input/IRQ/Disk/OS), flags and resolves indirect `jsr`/`jmp` targets, and disassembles Copper lists with inline RGB12 palette swatches, `BPLCON0` summary, and bitplane pointers.
- **Live vAmiga RPC Bridge &amp; RAM Diff:** Connects to vAmiga RetroShell over TCP JSON-RPC 2.0 (with `vAmiga.ini` backup/restore), parses CPU registers with clickable `PC`, exports AREK-compatible `bpstate` snapshots, and diffs two RAM dumps or snapshots with correlated labels and code xrefs.
- **Suite Handoff &amp; 16-Tool MCP Server (`--mcp-server`):** Exports buildable `.s` files to **AmigaPlayground**, raw slices + `.rip-manifest.json` hints to **RipDeluxe**, reveals source disks in **ADFinder**, and exposes 16 JSON-RPC 2.0 MCP tools (`inventory_input`, `disassemble_range`, `reclassify_region`, `set_label`, `set_comment`, `verify_roundtrip`, `import_ira_config`, `export_ira_config`, `search_anchors`, `hwscan_summary`, `xrefs`, `resolve_indirect`, `disassemble_copper`, `vamiga_run_probe`, `ram_diff`, `export_handoff`) plus the `disdeluxe` CLI.

## Keyboard Shortcuts

- `C` Code · `D` Data · `T` Text · `J` Jump Table · `P` Copper List
- `Space` follow reference · `Esc` navigate back
- `⌘B` verify round-trip · `⌘J` toggle bottom drawer · `⌘S` save project

## Sparkle Auto-Updates

DisDeluxe checks for updates via **DisDeluxe → Check for Updates…** using EdDSA-signed Sparkle 2 appcasts. Because the app is not notarized with Apple, run `xattr -rc "/Applications/DisDeluxe.app"` or unquarantine via [Sentinel](https://github.com/alienator88/Sentinel) after the first install.

*DisDeluxe never distributes copyrighted game disks or ROM images.*
