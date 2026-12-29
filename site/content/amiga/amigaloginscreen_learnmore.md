---
title: "Amiga Login Screen at a glance"
layout: "single"
slideshow: true
---

<p>
  <strong>Amiga Login Screen</strong> is a zero-dependency universal macOS droplet and command-line utility that formats classic Commodore Amiga Kickstart boot screens — or any custom pixel art or animated GIF — for crisp 1:1 desktop wallpapers and macOS Lock Screens.
</p>

<div class="slideshow-container" data-source="../images/slideshow/amigaloginscreen">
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

Requires **macOS 12 or later** (universal Apple silicon &amp; Intel binary; independent Lock Screen targeting requires **macOS 14 Sonoma or later**):

- [Download Latest Release (DMG / ZIP)](https://github.com/GINNOV/AmigaLoginScreen/releases/latest)
- [Release history (CHANGELOG)](https://github.com/GINNOV/AmigaLoginScreen/blob/master/CHANGELOG.md) · [Source on GitHub](https://github.com/GINNOV/AmigaLoginScreen)

Once installed, updates are built in via **Amiga Login Screen → Check for Updates…** (Sparkle 2).

## Droplet &amp; CLI Usage

- **Interactive Preset Picker:** Double-click **Amiga Login Screen.app** to choose **Kickstart 1.3**, **Kickstart 2.04**, or **Kickstart 3.1**, or pick a custom image or GIF from disk.
- **Drag &amp; Drop:** Drop any PNG, JPEG, GIF, WebP, TIFF, BMP, or HEIC onto the app icon in Finder or the Dock.
- **Command Line:**

```bash
./AmigaLoginScreen --preset 1.3
./AmigaLoginScreen --target desktop --preset 3.1
./AmigaLoginScreen --target both ~/Downloads/my_amiga_art.png
./AmigaLoginScreen --no-apply --output-dir ~/Desktop/out https://example.com/art.gif
```

## What's new in v1.1.0

- **Sparkle 2 Auto-Updates:** Integrated Sparkle 2.11.1 with **Check for Updates…** in both the app menu and the About dialog.
- **Real macOS 14+ Lock Screen Support:** Updates `WallpaperAgent` (`Index.plist`) `Idle` entries directly while keeping your desktop wallpaper untouched in **Lock Screen Only** mode.
- **Crisp Scaling &amp; Accurate Border Sampling:** Format-agnostic 8-bit RGBA corner sampling for indexed PNG/GIF, grayscale, 16-bit, and BGRA images; integer nearest-neighbor upscaling and high-quality downscaling.
- **CLI Improvements:** Added `--output-dir`, `--no-apply`, and `--version`, flexible flag ordering, strict URL validation, and non-zero exit codes on errors.
- **Reliability &amp; Packaging:** Unique output filenames so macOS refreshes wallpapers reliably, in-memory HTTP downloads, safe AppleScript escaping, main-thread AppKit calls, and hermetic XCTest/CLI suites.

*Classic Kickstart boot screen reference artwork credited to [amiga.lychesis.net](https://amiga.lychesis.net/applications/Kickstart.html).*
