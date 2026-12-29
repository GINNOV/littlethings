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

### Tab 3 — Module Builder (Native macOS Remus-style)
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

1. Install [Ollama](https://ollama.com/download) and pull a model (e.g., `ollama pull llama3.2`).
2. Enable **LLM sub-agents** in **Settings** and click **Test Ollama Connection** — installed models populate automatically in the model picker.
3. For on-disk ROMs, prompts are grounded in verified binary telemetry (header, checksum status, and actual `$4AFC` Resident modules).
4. Use **Re-research with Ollama** per ROM or **Refresh Missing Research** / **Cancel** in the sidebar.

---

Ready for concrete walkthroughs? See **[Practical Recipes](#amiga-rom-explorer--practical-recipes)**.


---

# Amiga ROM Explorer — Practical Recipes

Step-by-step walkthroughs for real-world Amiga ROM tasks using **Amiga ROM Explorer 3.0**.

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
