---
title: "PixDeluxe Quick Look at a glance"
layout: "single"
slideshow: true
---

<p>
  <strong>PixDeluxe Quick Look</strong> (<code>IFFViewer</code>) adds native macOS Finder thumbnails and Spacebar Quick Look previews for Amiga IFF, ILBM, LBM, and PBM images. Powered by the memory-safe <a href="https://github.com/GINNOV/swiftlibIFF" target="_blank" rel="noopener noreferrer">swiftlibIFF</a> package.
</p>

> **Note:** [PixDeluxe 1.2+](https://github.com/GINNOV/PixDeluxe) now bundles these exact Quick Look extensions — install this standalone app only if you want Finder previews and thumbnails without the full PixDeluxe editor/viewer.

Requires **macOS 14 or later** (universal Apple silicon & Intel binary):

- [Download IFFViewer 1.1 (Build 41) DMG](https://github.com/GINNOV/IFFViewer/releases/download/v1.1.41/IFFViewer-1.1_41.dmg)
- [All releases](https://github.com/GINNOV/IFFViewer/releases/tag/v1.1.41) · [Release history (CHANGELOG)](https://github.com/GINNOV/IFFViewer/blob/master/CHANGELOG.md) · [Source on GitHub](https://github.com/GINNOV/IFFViewer)

<div class="slideshow-container" data-source="../images/slideshow/iffviewer">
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

## Setup

1. Move **IFFViewer.app** into **Applications**.
2. Open it **once** to register the Quick Look Preview and Thumbnail extensions with macOS (you can quit it afterward).
3. Select any `.iff`, `.ilbm`, `.lbm`, or `.pbm` file in Finder and press **Spacebar** to preview.
