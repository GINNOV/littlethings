---
title: "RipDeluxe at a glance"
layout: "single"
slideshow: true
---

<p>
  <strong>RipDeluxe 1.0.0 (Build 1)</strong> is a native macOS raw Amiga asset ripper — built to pull planar graphics, BOBs with blitter masks, hardware &amp; attached sprites, bitmap fonts, Copper/<code>$0RGB</code> palettes, embedded <code>FORM</code>/<code>HUNK</code> containers, and raw Paula 8-bit signed PCM audio straight out of `.adf` floppies, Kickstart ROMs, and raw binaries.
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

- [Download RipDeluxe 1.0.0 (Build 1) DMG](https://github.com/GINNOV/RipDeluxe/releases/download/v1.0.0.1/RipDeluxe-1.0.0_1.dmg)
- [All releases &amp; Sparkle ZIP](https://github.com/GINNOV/RipDeluxe/releases/tag/v1.0.0.1) · [Release history (CHANGELOG)](https://github.com/GINNOV/RipDeluxe/blob/master/CHANGELOG.md) · [Source on GitHub](https://github.com/GINNOV/RipDeluxe)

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
