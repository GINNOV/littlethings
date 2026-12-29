---
title: "AuDeluxe at glance"
layout: "single"
slideshow: true
---

<p>
  A few screenshots to give you an idea of what the tool looks like and what it does. I spent many hours
  developing this tool, and I hope it will be useful for you. And so the people that enabled me with the
  <a href="https://github.com/OpenMPT/openmpt" target="_blank" rel="noopener noreferrer">OpenMPT library</a>, which is a key asset behind this tool.
</p>

AuDeluxe requires **macOS 14 or later** (universal Apple silicon & Intel binary). Download the latest release (**v2.1**, build 87):

- [Download AuDeluxe 2.1 (build 87) DMG](https://github.com/GINNOV/AuDeluxe/releases/download/v2.1.87/AuDeluxe-2.1_87.dmg)
- [All releases & Sparkle ZIP](https://github.com/GINNOV/AuDeluxe/releases/tag/v2.1.87) · [Release history (CHANGELOG)](https://github.com/GINNOV/AuDeluxe/blob/master/CHANGELOG.md) · [Source on GitHub](https://github.com/GINNOV/AuDeluxe)

<div class="slideshow-container" data-source="../images/slideshow/audeluxe">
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

## What's new in v1.9–v2.1

- **Amiga ProTracker 2.3D Tracker Console (`v2.1`):** Beveled steel-grey chrome, midnight-navy CRT grid, live LCD counters (`POS`, `PAT`, `ROW`, `BPM`, `SPD`), **ProTracker Classic / Modern Dark** themes, live stereo **Paula oscilloscope**, persisted **A500** low-pass filter, LED VU meters, and click-to-**Mute** / Option-click-to-**Solo** channels.
- **Playable Finder Quick Look & IFF 8SVX (`v2.0`):** Inline Play/Pause, timestamps, and scrubbing right inside Finder Quick Look (`AuDeluxeQL`) for tracker modules and native `IFF 8SVX` samples.
- **ADF Audio Extractor (`v2.0`, `⇧⌘A`):** Extract audio from AmigaDOS OFS/FFS disks and raw NDOS/trackloader sectors with inline auditioning and batch export to original format or WAV.
- **Offline WAV Export (`v1.9`, `⌘E`):** Render tracker modules offline with configurable sample rate, bit depth, stereo separation, interpolation filter, and extra loops.
- **Finder Open With & Local AI Playlists (`v1.9.1`):** Registered `org.videolan.mod` so `.mod` files open cleanly in AuDeluxe even alongside VLC, plus local AI playlist generation and classic `mod.*` / `med.*` prefix recognition.
