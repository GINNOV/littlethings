---
title: "send to ADF at a glance"
layout: "single"
slideshow: true
---

<p>
  <strong>send2adf</strong> is a lightweight C99 command-line utility for packaging host files and entire directory trees into bootable 880 KiB OFS Amiga Disk File (<code>.adf</code>) images on macOS and Linux.
</p>

There is currently no prebuilt public binary download — build locally from source:

- [Release history (CHANGELOG)](https://github.com/GINNOV/send2adf/blob/master/CHANGELOG.md) · [Build Guide](https://github.com/GINNOV/send2adf/blob/master/docs/build_adflib.md) · [Source on GitHub](https://github.com/GINNOV/send2adf)

<div class="slideshow-container" data-source="../images/slideshow/send2adf">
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

## Quick Usage

```bash
send2adf -o work.adf -N Workbench -B 1.3 demo.exe assets
```

- `-o` / `--output <file.adf>` — output disk image (required)
- `-N` / `--volname <name>` — Amiga volume label (required)
- `-B` / `--bootblock <none|1.3|2.0>` — bootblock selection (default `1.3`)
- `-v` / `-vv` — verbose or debug output

## Build Locally with Your Agent

```text
Clone https://github.com/GINNOV/send2adf, follow docs/build_adflib.md to stage the verified ADFlib dependency and build/test with cmake --preset ci && cmake --build --preset ci && ctest --preset ci --output-on-failure (or make build && make test), and let me know when it's ready to edit.
```
