---
title: "Amiga Playground at a glance"
layout: "single"
slideshow: true
---

<p>
  <strong>Amiga Playground</strong> is a native macOS workspace for writing, generating, assembling, and testing Motorola 68000 Commodore Amiga programs — bringing an editor, local Apple Silicon MLX AI assistant, <code>vasm</code> assembler, bootable ADF export, and emulator launchers into one place.
</p>

<div class="slideshow-container" data-source="../images/slideshow/amigaplayground">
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

Requires **macOS 14 or later**:

- [Download Amiga Playground 1.0.0 (Build 43) DMG](https://github.com/GINNOV/AmigaPlayground/releases/download/v1.0.0-b43/AmigaPlayground-1.0.0_43.dmg)
- [All releases & Sparkle ZIP](https://github.com/GINNOV/AmigaPlayground/releases/tag/v1.0.0-b43) · [Release history (CHANGELOG)](https://github.com/GINNOV/AmigaPlayground/blob/master/CHANGELOG.md) · [Source on GitHub](https://github.com/GINNOV/AmigaPlayground)
- [Amiga Playground ASM model (Hugging Face)](https://huggingface.co/bmove/amiga-playground-asm) · [Companion fine-tuning & MCP repo (aMiLa)](https://github.com/GINNOV/aMiLa)

Once installed, updates are built in via Sparkle.

## Highlights

- **Local Apple Silicon MLX AI Assistant:** Generates Motorola 68000 assembly using the [Amiga Playground ASM](https://huggingface.co/bmove/amiga-playground-asm) model (140/140 first-shot compile on the sealed harness) via the bundled `MLXServerHelper`.
- **Native 68k Assembly & C Workspace:** Built-in editor, compiler console, live `vasm` assembly, and synced tutorial catalog (`tutorials/`).
- **One-Click Disk Export & Emulators:** Export bootable ADF disks (`send2adf`) and launch directly in **FS-UAE**, **vAmiga**, or the embedded web emulator.
