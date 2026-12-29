---
title: "Amiga ROM Explorer — User Guide & Practical Recipes"
layout: "single"
---

# Amiga ROM Explorer — User Guide

Amiga ROM Explorer is a native macOS Kickstart ROM workbench, firmware atlas, and Quick Look previewer for Commodore Amiga preservationists, retro-hardware owners, and emulator users.

> **Legal note:** Amiga ROM Explorer never bundles, downloads, or redistributes copyrighted Commodore or Hyperion ROM images. All inspection, patching, and custom building operate strictly on files you legally own locally.

---

## 1. Quick Start

On first launch, the Setup Wizard lets you choose between two modes:

- **Reference Catalog Mode (default):** Browse all **148 researched firmware profiles** immediately — including Kickstart `0.7`–`3.1`, modern Hyperion `3.1.4` / `3.2` / `3.2.1` / `3.2.2`, `DiagROM v1.2.1` / `v1.3`, `AROS m68k`, `EmuTOS`, CDTV/CD32/A570 Extended ROMs, A3000 Boot ROMs, A1000 Bootstrap, and classic freezer cartridges.
- **Local Library Mode:** Point **Settings → Local library** at **one or more folders** on your Mac (e.g., Amiga Forever, FS-UAE, Downloads). Amiga ROM Explorer scans recursively in a single pass, hashes `.rom`, `.bin`, `.adf`, and **in-memory `.zip` archives** using streaming MD5, and links every recognized file to its catalog entry.

---

## 2. Catalog, Filters & Hardware Readiness

- **Sidebar Collections:** Browse by firmware type (`Kickstart`, `Extended ROM`, `Boot ROM`, `Bootstrap`, `Cartridges`) or by Amiga hardware model (`A1000` through `A4000T`, `CDTV`, `CD32`, `A570`).
- **Filter Chips & Sorting:** Narrow the ROM list by:
  - **Status:** `All`, `On Disk`, `Missing`
  - **Quality:** `All`, `Verified Good`, `Recommended` (star badge = canonical ROM for that machine)
  - **Chipset:** `All`, `OCS`, `ECS`, `AGA`
  - Sort by **Title**, **Version**, **Year**, or **Category**.
- **Hardware Readiness Dashboard:** Select **Hardware Readiness** in the sidebar to see a visual grid of all 13 Amiga systems with real museum photography and a live checklist (`Ready`, `Partial`, `Missing ROMs`).

---

## 3. Binary Inspection & Finder Quick Look

Selecting any on-disk ROM — or dropping any `.rom`, `.bin`, `.adf`, or `.zip` file onto the window (**File → Identify ROM File…**, `⌘I`) — runs the 68k binary inspector:

- **Kickstart Header:** Reads `$1111` (256 KB), `$1114` (512 KB), and `$1116` (Extended/CD32) magic headers, ROM version/revision, Exec version/revision, and initial PC.
- **Native Amiga Checksum:** Verifies the 32-bit big-endian additive end-around-carry checksum at `end − $18`. Invalid dumps are flagged immediately.
- **`$4AFC` Resident Modules:** Scans and lists embedded libraries, devices, resources, and tasks with their ROM address, version, and type.
- **Automatic Format Detection:** Detects **16-bit byte-swapped** EPROM dumps, **Cloanto `AMIROMTYPE1`** encrypted images (decrypting automatically when `rom.key` sits nearby), and **split HI/LO chip pairs** (`U6A`/`U6B`, `ROM0`/`ROM1`).
- **Hashes with One-Click Copy:** Copy MD5, SHA-1, and CRC32 directly from the detail or inspector sheet.
- **Finder Quick Look:** After launching the app once, select any `.rom` file in Finder and press **Spacebar** for an instant preview of its header, checksum status, hashes, and embedded modules.

---

## 4. ROM Workshop (`⌘E`)

Every edit in the **ROM Workshop** happens non-destructively in memory with full **Undo / Redo**, **Reset**, live **Amiga checksum status**, and **Export ROM…** (always writes to a new file).

### Tab 1 — EPROM Prep
- **Repair Amiga Checksum:** Recomputes and writes a valid checksum at `end − $18`.
- **16-bit Byte-Swap:** Converts between emulator big-endian order and EPROM programmer byte order (e.g., XGecu / TL866).
- **Double 256 KB → 512 KB:** Mirrors a Kickstart 1.2/1.3 image twice so it burns cleanly onto 27C400 / 27C4096 chips.
- **Split → HI (`U6A`) + LO (`U6B`):** Splits a 32-bit 512 KB ROM into paired 16-bit chip dumps for A1200/A3000/A4000 hardware.
- **Join HI + LO → Single ROM:** Interleaves two 16-bit chip dumps back into one emulator-ready `.rom`.
- **Decrypt Cloanto ROM:** Decrypts an `AMIROMTYPE1` ROM using your local `rom.key`.

### Tab 2 — Patch & Hex
- **Apply `.ips` / `.bps` Patch:** Applies standard IPS (including RLE & truncation) and BPS v1 patches (with CRC32 verification of source, target, and patch). Optional **Auto-repair checksum** keeps the Amiga checksum valid.
- **Export `.ips` Patch:** Generates a shareable `.ips` diff between the original ROM and your modified working buffer.
- **Bounded String Editor:** Searches printable ASCII strings inside the ROM and lets you edit them **strictly in-place** with a live byte-length counter so pointers are never shifted.
- **Hex Patcher:** Write hex bytes at any offset (`0x...` or `$...`) with a live **Diff vs Original** panel showing exact changed byte ranges.

### Tab 3 — Boot Screen (Kickstart 1.3 Visual Editor)
- Works on standard **Kickstart 1.3 (`r34.005`) 256 KB** ROMs and **doubled 512 KB** (`27C400`) copies — automatically mirroring edits across both halves and repairing native Amiga checksums.
- **Live 320×200 Preview:** Renders the hand-and-disk `strap` vector/flood-fill stream and 1-bit text bitmaps accurately with toggles for **Nodes**, **Text Layer**, and **4:3 CRT** aspect ratio.
- **4-Color 12-bit `$0RGB` Palette:** Edit colors visually with native color pickers or `R`/`G`/`B` nibble steppers (`0`–`F`), or apply one-click presets (**Original**, **Midnight Dark**, **Amber CRT**, **Phosphor Green**, **Synthwave**, **WB 2.x Grey**).
- **Interactive Vector & Flood-Fill Canvas:** Drag vertices/seeds in **Move** mode, add polyline strokes in **Draw Line** mode, or drop flood-fill seeds in **Flood Fill** mode while watching the live **412-byte Vector** and **310-byte Bitmap** budget gauges.
- **SVG Round-Trip & IPS Sharing:** **Export SVG…** / **Import SVG…** directly (compatible with Inkscape and `AmigaBootLogo`), or click **Export .ips Patch…** to share your theme legally without redistributing ROM bytes.

### Tab 4 — Module Builder (Native macOS Remus-style)
- Choose a target layout: **256 KB (`$FC0000`)**, **512 KB (`$F80000`)**, or **1 MB Extended (`$E00000` + `$F80000`)**.
- **Extract** any `$4AFC` Resident module from your base ROM, or **Strip / Restore** modules non-destructively.
- **Add AmigaDOS Hunk Modules** (`.library`, `.device`, filesystems) — the built-in relocator parses `HUNK_HEADER`, `HUNK_CODE`, `HUNK_DATA`, `HUNK_BSS`, `HUNK_RELOC32`, and `HUNK_RELOC32SHORT` and relocates 32-bit addresses directly to the target ROM base address.
- Check the live **Capacity Gauge** and **Pre-Flight Checks** (warns about missing `exec.library`, duplicates, or space overflow).
- Click **Build Custom ROM**, then **Test in Emulator** (auto-detects `vAmiga`, `FS-UAE`, `Amiberry`, or reveals the staged ROM in Finder), **Export ROM…**, or **Export 1 MB Extended + Standard Pair…**.

---

## 5. Emulator & WHDLoad Export + Audit Reports

- Open **File → Export for Emulator…** to copy or symlink your matched on-disk ROMs into exact layouts expected by **vAmiga**, **FS-UAE**, **Amiberry**, **RetroArch (PUAE)**, and **WHDLoad (`Devs:Kickstarts`)**. ROMs stored inside `.zip` archives are automatically extracted and copied.
- In **Settings**, click **Export Report** beside your scan summary to save a Markdown (`.md`), CSV (`.csv`), or JSON (`.json`) audit of mismatches, unrecognized files, and skipped archives.

---

## 6. Optional Local Ollama Enrichment

Amiga ROM Explorer works 100% offline using its shipped 148-profile research cache. To generate deeper AI notes for uncached or custom ROMs:

1. Install [Ollama](https://ollama.com/download) and pull a compact model (e.g., `ollama pull qwen2.5:1.5b` — ~986 MB; or `gemma3:1b` at ~815 MB for minimal disk footprint).
2. Enable **LLM sub-agents** in **Settings** and click **Test Ollama Connection** — installed models populate automatically in the model picker.
3. For on-disk ROMs, prompts are grounded in verified binary telemetry (header, checksum status, and actual `$4AFC` Resident modules).
4. Use **Re-research with Ollama** per ROM or **Refresh Missing Research** / **Cancel** in the sidebar.

---

## 7. Built-In MCP Server (Claude, Cursor, Codex & Antigravity)

When you prefer an external AI agent instead of running Ollama locally, **Amiga ROM Explorer** ships with a headless stdio MCP server (`--mcp-server`) — zero Dock icon, zero background daemon.

Open **Settings (`⌘,`) → MCP Server** to copy your exact config snippet and run **Test MCP Server**:

```json
{
  "mcpServers": {
    "amiga-rom-explorer": {
      "command": "/Applications/AmigaROMExplorer.app/Contents/MacOS/AmigaROMExplorer",
      "args": ["--mcp-server"]
    }
  }
}
```

Or add it directly in Codex CLI:

```bash
codex mcp add amiga-rom-explorer -- "/Applications/AmigaROMExplorer.app/Contents/MacOS/AmigaROMExplorer" --mcp-server
```

### Exposed MCP Tools (9)

- `search_catalog` — Search bundled ROM profiles by keyword, category, or machine.
- `inspect_rom` — Inspect headers, native checksums, encoding, hashes, catalog match, and `$4AFC` Resident modules (supports `.zip`).
- `scan_library` — Scan local ROM folders and report matches, skipped archives, mismatches, and unrecognized files.
- `hardware_readiness` — Check canonical Kickstart & Extended ROM readiness across all 13 Amiga models.
- `compare_roms` — Diff two ROMs (metadata, Resident version changes, and changed byte ranges).
- `save_research_profile` — Save AI-generated research straight into Amiga ROM Explorer's local cache.
- `prep_eprom` — Run `repair_checksum`, `byte_swap`, `double_256_to_512`, `split_hi_lo`, or `decrypt_cloanto`.
- `patch_rom` — Apply `.ips`/`.bps` patches or create shareable `.ips` binary deltas.
- `kickstart13_boot_screen` — Inspect, recolor (by preset or 4 `$0RGB` colors), or export SVG for Kickstart 1.3 (`r34.005`).

---

Ready for concrete walkthroughs? See **[Practical Recipes](#amiga-rom-explorer--practical-recipes)**.

---

# Amiga ROM Explorer — Practical Recipes

Step-by-step walkthroughs for real-world Amiga ROM tasks using **Amiga ROM Explorer 3.2**.

---

## Why Create or Customize Your Own Amiga ROM?

Most Amiga owners start with stock Commodore Kickstarts, which still work wonderfully for classic floppy software — so why build, patch, or modify your own ROM?

- **Cold-boot modern >4 GB storage (no double-reboot):** Bake updated `scsi.device`, `compactflash.device`, or `PFS3AIO` directly into a 512 KB or 1 MB custom Kickstart so A600, A1200, and A4000 machines mount large CF/SD drives immediately on power-up instead of waiting for `LoadModule` to soft-reboot every single time.
- **Faster startup & more free RAM:** Resident modules running straight from ROM (`$E00000` / `$F80000`) save precious Chip and Fast RAM that `SetPatch` or `LoadModule` would otherwise allocate. Stripping unused residents (or moving `workbench.library` to disk) frees space for faster modern replacements such as an updated `icon.library`.
- **Keep real hardware alive:** Replace aging mask ROMs or upgrade classic machines by preparing byte-swapped `27C400`/`27C4096` EPROMs (A500/A600/A2000) or paired `U6A`/`U6B` chips (A1200/A3000/A4000).
- **Use legally owned ROMs everywhere:** Decrypt Cloanto *Amiga Forever* `AMIROMTYPE1` images using your own `rom.key` so they run natively on MiSTer FPGA, PiStorm, vAmiga, FS-UAE, and real EPROMs.
- **Personalize your Amiga:** Customize version banners or recolor and redraw the iconic Kickstart boot screen, testing every edit safely in an emulator before touching real hardware.
- **Share tweaks legally:** Export your edits as tiny `.ips` binary delta patches so anyone who owns the same base Kickstart can apply your customization without anyone redistributing copyrighted ROM images.

### Quick Index

- **Inspect & Organize:** [Recipe 1](#recipe-1-identify-an-unknown-rom-or-zip-file) (Identify files) · [Recipe 7](#recipe-7-set-up-whdload-vamiga-fs-uae--retroarch-in-one-shot) (Emulator & WHDLoad setup)
- **Prep Real Hardware & Decrypt:** [Recipe 2](#recipe-2-prep-a-kickstart-13-rom-for-a-27c400-eprom-amiga-500) (27C400 EPROM) · [Recipe 3](#recipe-3-split-a-512-kb-amiga-1200-kickstart-into-u6a-hi--u6b-lo-chips) (HI/LO split) · [Recipe 4](#recipe-4-decrypt-an-amiga-forever-cloanto-rom-with-your-romkey) (Cloanto decrypt)
- **Patch, Build & Personalize:** [Recipe 5](#recipe-5-apply-a-community-ipsbps-patch-or-create-your-own-ips-patch) (IPS/BPS patches) · [Recipe 6](#recipe-6-build-a-custom-1-mb-kickstart-rom-e00000--f80000) (1 MB custom ROM) · [Recipe 8](#recipe-8-customize-a-rom-banner-string-safely-no-pointer-corruption) (Banner strings) · [Recipe 9](#recipe-9-alter-the-famous-hand-holding-the-disk-boot-screen-kickstart-13) (Hand-and-disk boot screen)

---

## Recipe 1: Identify an Unknown `.rom` or `.zip` File

**Goal:** Find out which Kickstart version an unknown file is, whether its dump is healthy, and what modules are inside — without adding it to your library.

1. Drag the `.rom`, `.bin`, `.adf`, or `.zip` file anywhere onto the **Amiga ROM Explorer** window (or press `⌘I` / **File → Identify ROM File…**).
2. In the **ROM Inspector** sheet, read the **Header & Checksums** card:
   - Check **Kickstart Version** and **ROM Layout** (e.g., `v34.5 · 256 KB Kickstart`).
   - Verify **Native Checksum** shows a green **Valid** badge.
   - If the file is encrypted by Cloanto, place your `rom.key` in the same folder and re-open it.
3. If the MD5 matches a known entry, click **Show in Catalog** to jump directly to its hardware compatibility and history notes.
4. Use the filter box under **Resident Modules** (e.g., type `scsi` or `dos`) to inspect exact embedded library/device versions.

> **Quick tip:** Select any `.rom` file in Finder and press **Spacebar** to see the same telemetry via Quick Look.

---

## Recipe 2: Prep a Kickstart 1.3 ROM for a 27C400 EPROM (Amiga 500)

**Goal:** Convert a standard 256 KB big-endian Kickstart 1.3 ROM into a 512 KB byte-swapped image ready for an XGecu/TL866 EPROM programmer.

1. Select your on-disk Kickstart 1.3 ROM in the catalog and click **Open in Workshop** (or press `⌘E` and load it manually).
2. Confirm the top status pill says **Checksum valid** (`256 KB`).
3. On the **EPROM Prep** tab:
   - Click **Run** on **Double 256 KB → 512 KB**. The buffer becomes `512 KB` (`27C400`/`27C4096` ready) and the checksum remains valid.
   - Click **Run** on **16-bit Byte-Swap** so each 16-bit word matches little-endian EPROM programmer expectations.
4. Click **Export ROM…** and save as `kick13-27c400-swapped.bin`.
5. Burn to your erased 27C400/27C4096 EPROM and verify against the exported file.

---

## Recipe 3: Split a 512 KB Amiga 1200 Kickstart into `U6A` (HI) & `U6B` (LO) Chips

**Goal:** Prepare paired 16-bit EPROM images for a 32-bit Amiga (`A1200`, `A3000`, `A4000`).

1. Open your verified-good 512 KB Kickstart 3.1 (`r40.068`) in **ROM Workshop**.
2. On the **EPROM Prep** tab, click **Run** on **Split → HI (U6A) + LO (U6B)**.
3. Choose an output folder. The app writes:
   - `<name>-HI-U6A.bin` (256 KB, even 16-bit words)
   - `<name>-LO-U6B.bin` (256 KB, odd 16-bit words)
4. *(Optional programmer step)* Load each `.bin` back into the workshop, run **16-bit Byte-Swap**, and re-export if your programmer expects byte-swapped input.
5. **Sanity check:** Click **Join HI + LO → Single ROM**, pick both unswapped chips, and confirm the top badge returns to **Checksum valid** with the exact original MD5!

---

## Recipe 4: Decrypt an Amiga Forever Cloanto ROM with Your `rom.key`

**Goal:** Convert a legally purchased Cloanto `AMIROMTYPE1` encrypted ROM into a plain unencrypted `.rom` for MiSTer FPGA, vAmiga, or real hardware.

1. Open the encrypted `.rom` file in **ROM Workshop** (`⌘E`). The **Encoding** row displays `Cloanto Encrypted (Needs rom.key)`.
2. On the **EPROM Prep** tab, click **Run** on **Decrypt Cloanto ROM**.
3. Select your `rom.key` file when prompted.
4. Confirm the status updates to **Checksum valid** and the Kickstart header version appears.
5. Click **Export ROM…** to save the unencrypted `.rom`.

---

## Recipe 5: Apply a Community `.ips`/`.bps` Patch (or Create Your Own `.ips` Patch)

**Goal:** Safely patch a Kickstart ROM and verify every modified byte before saving.

### Applying a patch
1. Load your clean base ROM in **ROM Workshop** and switch to **Patch & Hex**.
2. Leave **Auto-repair checksum** turned on.
3. Click **Apply .ips / .bps Patch…** and choose the patch file.
   - For `.bps` patches, CRC32 checksums of both the source ROM and patched output are verified automatically.
4. Review the **Live Diff vs Original** card to inspect differing byte counts and exact `$OFFSET` ranges.
5. Click **Test in Emulator** or **Export ROM…**.

### Creating a shareable `.ips` patch
1. Start from the clean original ROM in **ROM Workshop**.
2. Make your edits (string edit, hex patch, or module change).
3. Click **Export .ips Patch…** to save only the binary delta — share the `.ips` file without ever redistributing copyrighted ROM bytes.

---

## Recipe 6: Build a Custom 1 MB Kickstart ROM (`$E00000 + $F80000`)

**Goal:** Inject modern AmigaDOS hunk modules (e.g., `compactflash.device`, `PFS3AIO`, updated `icon.library`) into a custom 1 MB extended Kickstart build.

1. Open your 512 KB base Kickstart ROM (e.g., `3.1 r40.068` for A1200) in **ROM Workshop** and switch to the **Module Builder** tab.
2. Under **Custom Kickstart Layout**, select **1 MB Extended ($E00000 + $F80000)**.
   - Standard 512 KB stays intact in the upper `$F80000` half; your new modules are relocated to `$E00000` in the lower half.
3. *(Optional)* In **Base ROM Resident Modules**, click **Extract** to save any existing module, or **Strip** to disable an unwanted resident (such as `workbench.library` if loading it from disk).
4. Click **Add Module…** and select one or more AmigaDOS hunk binaries (`.library`, `.device`, filesystem). Check the **Capacity Gauge** and **Pre-Flight Checks** panel.
5. Click **Build Custom ROM**. The app relocates all `HUNK_RELOC32` / `HUNK_RELOC32SHORT` pointers to exact ROM addresses and computes valid native Amiga checksums for both halves.
6. Click **Test in Emulator** to verify boot in `vAmiga` / `FS-UAE`, then click **Export 1 MB Extended + Standard Pair…** (or split each 512 KB half to HI/LO EPROM chips).

---

## Recipe 7: Set Up WHDLoad, vAmiga, FS-UAE & RetroArch in One Shot

**Goal:** Organize ROMs from multiple folders into exact filenames expected by your emulators and WHDLoad.

1. Open **Settings** (`⌘,`) → **Local library** and click **Add Folder…** for each ROM folder you own (e.g., Amiga Forever, Downloads, archive `.zip` folder).
2. Review the scan summary and optionally click **Export Report** (`.md`, `.csv`, or `.json`) to keep an audit log of mismatches or unrecognized files.
3. Open **Hardware Readiness** in the sidebar to verify each Amiga system shows **Ready** (e.g., A1200 has `KS 3.1 r40.068`, CD32 has both Kickstart and Extended ROM).
4. Choose **File → Export for Emulator…**.
5. Pick a preset (`WHDLoad (Devs:Kickstarts)`, `vAmiga`, `FS-UAE`, `Amiberry`, or `RetroArch (PUAE)`), choose **Copy files** or **Create symlinks** (zipped ROMs extract automatically), and click **Export…**.

---

## Recipe 8: Customize a ROM Banner String Safely (No Pointer Corruption)

**Goal:** Change an ASCII version banner or label inside a ROM without shifting offsets or breaking the checksum.

1. Open your ROM in **ROM Workshop** and switch to **Patch & Hex**.
2. In **Bounded String Editor**, type a search term (e.g., `Kickstart` or `exec`) and click **Scan**.
3. Click the matching string row. Notice the live byte counter (e.g., `18 / 24 bytes`).
4. Enter your replacement text — the **Apply** button stays disabled if you exceed the original slot's byte budget, protecting every downstream pointer in the ROM.
5. With **Auto-repair checksum** enabled, click **Apply**.
6. Use **Undo** / **Redo** anytime, verify **Live Diff vs Original**, test in an emulator, and export via **Export ROM…**.

---

## Recipe 9: Alter the Famous "Hand Holding the Disk" Boot Screen (Kickstart 1.3)

**Goal:** Recolor or redraw the iconic Kickstart 1.3 (`r34.005`, 256 KB) "Insert Workbench disk" hand graphic, verify it live in an emulator, and share your theme as a legal `.ips` patch (or prep it for a real EPROM).

### How the Graphic Actually Works

Contrary to popular myth, the Kickstart 1.2/1.3 hand-and-disk image is **not** a flat bitmap. To squeeze it into scarce 256 KB ROM space, Commodore's `strap` module renders it on a 320×200 4-color screen using three tiny blocks inside standard **Kickstart 1.3 (`r34.005`, 256 KB)**:

1. **4-Color OCS/ECS Palette (8 bytes at `0x2872A`–`0x28731`):** Four 16-bit big-endian 12-bit `$0RGB` words (`COLOR00` = background, `COLOR01`–`COLOR03` = outlines, disk body, and hand/label fills).
2. **Vector & Flood-Fill Stream (412 bytes at `0x289D0`–`0x28B6B`):** Byte pairs drawn relative to screen origin `(70, 40)` via `graphics.library` (`FF <pen>` starts a polyline stroke, `FE <pen>` sets a flood-fill seed point, and `FF FF` terminates the stream).
3. **1-Bit Text/Label Bitmaps (310 bytes at `0x28B6C`–`0x28CA1`):** Small monochrome templates rendered with `BltTemplate` (6-byte header + bitmap words, terminated by `FF FF`).

> **Revision note:** The exact offsets above are for standard **Kickstart 1.3 `r34.005` (256 KB, A500/A1000/A2000)**. Always confirm your dump's version and checksum in the ROM Inspector first, and test changes in an emulator before burning an EPROM.

### Part A — Recolor the Hand & Disk Visually (Zero Hex Editing)

1. Open your clean 256 KB **Kickstart 1.3 (`r34.005`)** (or a doubled 512 KB `27C400` copy) in **ROM Workshop** (`⌘E`) and switch to the **Boot Screen** tab.
2. You'll immediately see a live **320×200** pixel-accurate preview of the hand-and-disk screen with toggles for **Nodes**, **Text Layer**, and **4:3 CRT** aspect ratio.
3. Click any **Preset** (**Midnight Dark**, **Amber CRT**, **Phosphor Green**, **Synthwave**, **WB 2.x Grey**, or **Original**) — or tweak each of the 4 colors with the native color picker or `R`/`G`/`B` (`0`–`F`) nibble steppers. Every edit automatically updates the native 32-bit checksum (and mirrors across both halves if you loaded a doubled 512 KB ROM).
4. Click **Test in Emulator** (`vAmiga` / `FS-UAE`) to boot straight into your themed Kickstart 1.3 screen!
5. Click **Export .ips Patch…** to share your color theme legally as a tiny ~25-byte patch, or switch to **EPROM Prep** ([Recipe 2](#recipe-2-prep-a-kickstart-13-rom-for-a-27c400-eprom-amiga-500)) to double and byte-swap it for a real Amiga 500 `27C400` chip.

### Part B — Redraw the Vector Artwork (Interactive Canvas or SVG Round-Trip)

Edit the 412-byte vector/flood-fill stream directly inside the **Boot Screen** tab — no command line required:

1. **Direct canvas editing:**
   - Choose **Move** to drag any existing vertex or flood-fill seed (diamond handle) on the canvas.
   - Choose **Draw Line**, pick a pen color dot (`0`–`3`), click to place polyline vertices, and click **Finish Stroke** when done.
   - Choose **Flood Fill** to drop fill seeds inside closed shapes.
   - Watch the live **Vectors (`XXX / 412 B`)** and **Bitmaps (`YYY / 310 B`)** pills, and use **Vector Operations** to select or delete individual strokes/fills.
2. **SVG round-trip (Inkscape / `AmigaBootLogo`):**
   - Click **Export SVG…** to save your artwork as a clean 320×200 SVG (`<line>`, `<polyline>`, `<polygon>`, and `<circle>` flood-fill seeds).
   - Edit it in Inkscape (or with [`AmigaBootLogo`](https://github.com/JensRestemeier/AmigaBootLogo)) using up to **4 colors** and straight lines/polygons within the **412-byte** vector budget.
   - Click **Import SVG…** to load it straight back into the Workshop — checksums repair automatically!
   - Optional: click **Clear Text** if you want a pure custom logo without the default Kickstart 1.3 bitmap text.
3. Click **Test in Emulator** to preview live, **Export .ips Patch…** to share legally, or prep for hardware in **EPROM Prep** ([Recipe 2](#recipe-2-prep-a-kickstart-13-rom-for-a-27c400-eprom-amiga-500)).

> **Under-the-hood hex experiment:** If you prefer raw hex on the **Patch & Hex** tab, the palette sits at `0x2872A` (e.g., Midnight Dark `01 13 00 00 0E EF 03 8F`), vectors start at `0x289D0`, and bitmaps start at `0x28B6C`. Try writing `FF FF` at `0x289D0` to hide the vector hand and disk while leaving the bitmap labels — or `FF FF` at `0x28B6C` to hide the bitmap labels while keeping the hand and disk! Click **Undo** or **Reset** when finished.

### Part C — What About Kickstart 2.04 / 3.0 / 3.1 (Animated Floppy Screen)?

Kickstart 2.x and 3.x replaced the 1.x hand with the animated purple/grey diskette-insertion screen inside `strap` (`v37`–`v40`), which uses a different internal format. On those ROMs, customize the boot screen by either applying a community boot-logo `.ips`/`.bps` patch on the **Patch & Hex** tab ([Recipe 5](#recipe-5-apply-a-community-ipsbps-patch-or-create-your-own-ips-patch)) or swapping/injecting a custom boot module via **Module Builder** on a 512 KB or 1 MB Extended Kickstart ([Recipe 6](#recipe-6-build-a-custom-1-mb-kickstart-rom-e00000--f80000)).
