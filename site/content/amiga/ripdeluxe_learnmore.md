---
title: "RipDeluxe at a glance"
layout: "single"
slideshow: true
---

<p>
  <strong>RipDeluxe 1.1.1 (Build 3)</strong> is a native macOS raw Amiga asset ripper — built to pull planar graphics, BOBs with blitter masks, hardware &amp; attached sprites, bitmap fonts, Copper/<code>$0RGB</code> palettes, embedded <code>FORM</code>/<code>HUNK</code> containers, and raw Paula 8-bit signed PCM audio straight out of `.adf` floppies, Kickstart ROMs, and raw binaries.
</p>

<div class="slideshow-container" data-source="../images/slideshow/ripdeluxe">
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

- [Download RipDeluxe 1.1.1 (Build 3) DMG](https://github.com/GINNOV/RipDeluxe/releases/download/v1.1.1.3/RipDeluxe-1.1.1_3.dmg)
- [All releases &amp; Sparkle ZIP](https://github.com/GINNOV/RipDeluxe/releases/tag/v1.1.1.3) · [Release history (CHANGELOG)](https://github.com/GINNOV/RipDeluxe/blob/master/CHANGELOG.md) · [Source on GitHub](https://github.com/GINNOV/RipDeluxe)

## What's new in v1.1.1

- **Dynamic Visualizer Viewport & Fit Mode (`⌘9`):** Fixed stale `ScrollView` dimensions when switching files/objects, added crisp integer Fit scaling, and reset planar state cleanly on load.
- **Native Carved `FORM ILBM` Preview (`IFFReader`):** Clicking any detected `IFF Image` row now decodes raw or ByteRun1 ILBM screens (including optional mask planes) directly at their true `BMHD` dimensions and palette.
- **Automatic Raw Paula Audio Scout:** Detects headerless 8-bit signed PCM audio regions automatically via entropy, DC offset, dynamic range, and autocorrelation — clicking jumps straight into Audio Scout.
- **Entropy Hover Readout, Legend & Category Filters:** Live Track/offset/classification readout on hover, 5-color legend (`Empty`, `Tables`, `Visual`, `Audio`, `Packed`), `All` / `Visual` / `Audio` / `Palette` / `Data` filter pills, distinct numbered hit names, ADF track prefixes, and tighter Copper detection.
- **Clearer *Amegas* Guide Context:** Explains the mirrored NTSC (`0x001600`) and PAL (`0x07D400`) disk layout and why headerless tiles/BOBs/sprites/fonts don't appear in `Detected`.

## What's new in v1.1.0

- **Interactive Guides Side Rail (`⇧⌘G`):** Collapsible trailing rail with track picker, numbered step pills, completion tracking, **Apply Step**, **Bookmark**, and **Previous / Next** navigation.
- **Built-In Practice Disk:** One-click synthetic binary (`RipDeluxe_Practice.bin`) containing a ByteRun1 `FORM ILBM`, Copper `COLOR00..15` list, 4 sequential `32×32` 4-bpl tiles with inline `$0RGB` palettes, 4 `32×16` BOB+mask frames, 8 rotating `16×16` 2-bpl sprites, 16 `8×7` font glyphs, an embedded `HUNK`, a Paula SFX, and a looping arpeggio.
- **Amegas (1987) Dissection Track (8 steps):** Exact one-click presets for the 880 KB ADF (Stage 1 splash, PAL screen, 12 bg tiles, 41 paddle BOBs, 54 hardware sprites, `8×7` font, level `HUNK`, and Karsten Obarski's looping track at period `716` PAL).
- **Field Manual Track (5 steps):** Concise playbook for triaging entropy bands, locking planar alignment, hunting palettes, auditioning raw Paula PCM, and saving `.ripdeluxe.json` recipes.
- **Styled DMG Background Fix:** Switched `gendmg.sh` to `dmgbuild` so the `BACK TO THE AMIGA` background and icon layout bind reliably without Finder AppleEvents.

## Key Capabilities

- **6 Planar Graphics Layouts:** Interleaved, plane-by-plane (sequential), BOB + blitter mask, 2-bpl hardware sprites, 4-bpl attached sprites, and 1-bpl bitmap fonts — with modulo/stride, multi-frame sprite sheets, and inline per-record 12-bit `$0RGB` palettes.
- **Entropy Heatmap &amp; Auto-Carver:** Interactive Shannon entropy minimap plus signature scanning for `FORM` (`ILBM`, `PBM`, `8SVX`), AmigaDOS `HUNK` (`000003f3`), ProTracker/OctaMED modules, Copper `COLORxx` lists, and Amiga packers (`PP20`, `CrM!`, `IMP!`, `ATN!`, `Ice!`, `RNC`, `S404`, `TPWM`, `XPKF`).
- **Raw Paula Audio Scout:** Interactive 8-bit signed PCM waveform scrubber with loop handles, PAL (`3546895 / period`) &amp; NTSC (`3579545 / period`) clock auditioning, live `AVAudioEngine` playback, and export to `.8svx` / `.wav`.
- **Cross-Suite Handoff &amp; Recipes:** One-click **Edit in PixDeluxe** (emitting clean IFF ILBM), **Open in AuDeluxe** (emitting IFF 8SVX), and reproducible `.ripdeluxe.json` extraction recipes.
- **Built-In Headless Stdio MCP Server (`--mcp-server`):** Zero-dependency JSON-RPC 2.0 server exposing 7 tools (`inspect_binary`, `scan_entropy_and_signatures`, `find_palettes`, `render_planar`, `extract_container`, `export_audio`, `apply_recipe`) with inline PNG previews for Claude Desktop, Cursor, Codex, and Antigravity.

## Keyboard Shortcuts

- `←` / `→` — step ±1 byte · `⇧←` / `⇧→` — step ±1 row · `⌥←` / `⌥→` — step ±1 frame
- `[` / `]` — adjust width · `1`–`6` — switch bitplanes
- `⌘B` — bookmark current region · `⌘E` — Edit in PixDeluxe / Open in AuDeluxe
- `Space` — play/stop Paula preview · `⌘L` — toggle loop

## Sparkle Auto-Updates

RipDeluxe checks for updates via **RipDeluxe → Check for Updates…** using EdDSA-signed Sparkle 2 appcasts. Because the app is not notarized with Apple, run `xattr -rc "/Applications/RipDeluxe.app"` or unquarantine via [Sentinel](https://github.com/alienator88/Sentinel) after the first install.

*RipDeluxe never distributes copyrighted game disks or ROM images.*
