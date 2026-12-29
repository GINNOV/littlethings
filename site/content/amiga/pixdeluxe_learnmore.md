---
title: "PixDeluxe at glance"
layout: "single"
slideshow: true
---

<p>
  A few screenshots to give you an idea of what the tool looks like and what it does. I spent many hours
  developing this tool, and I hope it will be useful for you. Powered by the memory-safe, zero-dependency <a href="https://github.com/GINNOV/swiftlibIFF" target="_blank" rel="noopener noreferrer">swiftlibIFF</a> package (<code>CSafeIFF</code> + <code>SwiftLibIFF</code>).
</p>

PixDeluxe requires **macOS 14 or later** (universal Apple silicon & Intel binary). Download the latest release (**v1.3.1**, Build 116):

- [Download PixDeluxe 1.3.1 (Build 116) DMG](https://github.com/GINNOV/PixDeluxe/releases/download/v1.3.1.116/PixDeluxe-1.3.1_116.dmg)
- [All releases & Sparkle ZIP](https://github.com/GINNOV/PixDeluxe/releases/tag/v1.3.1.116) · [Release history (CHANGELOG)](https://github.com/GINNOV/PixDeluxe/blob/master/CHANGELOG.md) · [Source on GitHub](https://github.com/GINNOV/PixDeluxe)

<div class="slideshow-container" data-source="../images/slideshow/pixdeluxe">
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

## What's new in v1.2–v1.3.1

- **Built-in Amiga Pixel-Art Editor (`v1.3`):** Edit Amiga IFF/ILBM images directly inside PixDeluxe with launch and reopen settings honored cleanly on boot (`v1.3.1`).
- **Bundled Finder Quick Look (`v1.2`):** Includes Preview and Thumbnail extensions directly inside `PixDeluxe.app` (powered by `swiftlibIFF` 1.0.0) for `.iff`, `.ilbm`, `.lbm`, and `.pbm` files — just open PixDeluxe once after moving it to Applications.
- **Batch Conversion & Inspection:** Batch PNG/JPEG ↔ IFF conversion with 1–8 bitplane selection, folder browsing with background thumbnails, metadata inspection, and **Generate and Copy Hexdump** (`⇧⌘H`).
- **ADFinder Save-Back:** Seamless **Edit in PixDeluxe** workflow straight out of ADFinder disk images.
