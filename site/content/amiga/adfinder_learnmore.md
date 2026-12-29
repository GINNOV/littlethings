---
title: "ADF.inder at glance"
layout: "single"
slideshow: true
---

<p>
  A few screenshots to give you an idea of what the tool looks like and what it does. I spent many hours
  developing this tool, and I hope it will be useful for you. And so the people that enabled me with the <a href="https://github.com/adflib/ADFlib" target="_blank" rel="noopener noreferrer">ADFlib library</a>, which is a key asset behind this tool.
</p>

ADFinder requires macOS 15 or later. Download the latest release (**v1.4.1**, Build 1246):

- [Download for Apple Silicon (arm64 DMG)](https://github.com/GINNOV/ADFinder/releases/download/v1.4.1/ADFinder-1.4.1_1246-arm64.dmg)
- [Download for Intel (x86_64 DMG)](https://github.com/GINNOV/ADFinder/releases/download/v1.4.1/ADFinder-1.4.1_1246-x86_64.dmg)
- [All releases & checksums](https://github.com/GINNOV/ADFinder/releases/tag/v1.4.1) · [Release history (CHANGELOG)](https://github.com/GINNOV/ADFinder/blob/master/CHANGELOG.md) · [Source on GitHub](https://github.com/GINNOV/ADFinder)

<div class="slideshow-container" data-source="../images/slideshow/adfinder">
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

## What's new in v1.4.1

- **Classic X-Copy Pro Artwork & Full-Window CRT Layout:** Added a pixel-art `X-COPY PRO` 3D bitmap banner with Amiga Copper raster bars, scanlines, and a 3.5" Amiga floppy icon with live drive LED, and eliminated the empty dark-gray bands at any window size.
- **Flicker-Free, Deduplicated Menus:** Identity-stable menu command routing keeps the macOS menu bar responsive without flickering, with disk actions under **File**, Amiga operations under **Amiga**, and **X-Copy Pro**, **Disk Comparator**, and **ADFlib Console** under **Tools**.

## Highlights from v1.4.0

- **X-Copy Pro (`⇧⌘X` / Tools → X-Copy Pro…):** Amiga X-Copy Pro homage with dual `LOWER`/`UPPER` 80-track matrix, optional Chinon floppy stepper audio, and 6 modes — `DOSCOPY`, `RAW COPY` + `VERIFY`, `CHECKDISK`, `DIFF`, `FORMAT`, and `BATCH`.
- **NDOS / Custom Trackloader Support:** Inspect non-DOS and `DOS\0` trackloader `.adf` images in read-only mode with geometry, bootblock checksum status, active track counts, and extracted bootblock text.
- **PixDeluxe Integration:** IFF Quick Look sniffing and **Edit in PixDeluxe** save-back directly into your disk image.

## Highlights from v1.3.0

- **Finder Open With & Modal Dialogs:** Registered `.adf` and `.hdf` document types for Finder **Open With** and Dock drop, with genuinely modal dialogs and Settings.
- **Power-User Disk Tools:** DD/HD floppy creation, multi-partition RDB HDF sidebar picker, Bootblock Manager, disk integrity checker, sortable multi-column table with `hsparwed` flags, clickable breadcrumb bar, inline/recursive search, filenote/comment editing, and lazy drag-out to Finder.
