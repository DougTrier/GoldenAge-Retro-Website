/*
 * Goldenage Retro
 * Copyright © 2026 Doug Trier
 *
 * Licensed under the Apache License, Version 2.0.
 * See the LICENSE file in the project root for license information.
 * SPDX-License-Identifier: Apache-2.0
 */
(function () {
  'use strict';
  const DATA = [
    {"family": "nintendo", "system": "Nintendo 3DS", "aliases": "3ds n3ds", "standalones": ["Azahar", "Azahar (Lime3DS pkg)", "+AzaharPlus+", "Citra MMJ", "Citra MMJ Antutu", "Panda3DS"], "extra": "Also cataloged: Citra Canary, Mandarine", "tag": "6 standalones"},
    {"family": "nintendo", "system": "Nintendo DS", "aliases": "nds ds dsi", "standalones": ["DraStic", "melonDS", "WatermelonDS", "SeedlessDS", "NooDS", "SkyEmu", "Phobos", "Omnidroid"], "extra": "Dual-screen friendly · Also cataloged: melonDS Dual & Nightly", "tag": "8 standalones"},
    {"family": "nintendo", "system": "GameCube & Wii", "aliases": "gc gcn ngc wii", "standalones": ["Dolphin Official", "Dolphin for Handheld", "Dolphin MMJR2"], "extra": "Also cataloged: MMJ, MMJR3, Ishiiruka Dark", "tag": "3 standalones"},
    {"family": "sony", "system": "PlayStation 2", "aliases": "ps2 sony", "standalones": ["NetherSX2", "ARMSX2", "EmuCoreX", "EmuCoreX (v064)", "Play!"], "extra": "Also cataloged: ARMSX2 Legacy & Nightly", "tag": "5 standalones"},
    {"family": "sony", "system": "PSP", "aliases": "psp playstation portable", "standalones": ["PPSSPP", "PPSSPP Legacy", "EmuCoreA", "EmuCoreA (parallel)", "Phobos", "Omnidroid"], "extra": "Also cataloged: PPSSPP Gold", "tag": "6 standalones"},
    {"family": "nintendo", "system": "Game Boy Advance", "aliases": "gba", "standalones": ["GBA DS", "GBA.emu", "My Boy! Free", "Pizza Boy A Basic", "SkyEmu", "NooDS", "Phobos", "Omnidroid"], "extra": "GBA DS supports dual-screen companion display", "tag": "8 standalones"},
    {"family": "sony", "system": "PlayStation (PS1)", "aliases": "ps1 psx psone", "standalones": ["DuckStation", "ARMSX1", "EmuCoreR", "EmuCoreR (parallel)", "Phobos", "Omnidroid", "EmuBox"], "extra": "7 standalone routes + RetroArch SwanStation / PCSX", "tag": "7 standalones"},
    {"family": "nintendo", "system": "Nintendo 64", "aliases": "n64 64dd", "standalones": ["M64Plus FZ", "M64Plus FZ Pro", "Gopher64", "Joey64", "Super64 Plus", "Phobos", "Omnidroid"], "extra": "Also cataloged: M64Plus Amazon & Alpha · Phobos covers 64DD", "tag": "7 standalones"},
    {"family": "sega", "system": "Dreamcast / NAOMI / Atomiswave", "aliases": "dc dreamcast", "standalones": ["Flycast", "redream", "Phobos", "Omnidroid"], "extra": "Flycast covers Dreamcast, NAOMI & Atomiswave", "tag": "4 standalones"},
    {"family": "nintendo", "system": "Nintendo Switch", "aliases": "switch ns nsw", "standalones": ["Eden", "Eden Duo", "yuzu"], "extra": "Eden Duo adds dual-screen support", "tag": "3 standalones"},
    {"family": "nintendo", "system": "Super Nintendo", "aliases": "snes sfc super famicom", "standalones": ["Snes9x EX+", "Snes9x EX", "EmuBox", "Phobos", "Omnidroid"], "extra": "Also supported via RetroArch Snes9x", "tag": "5 standalones"},
    {"family": "nintendo", "system": "NES / Famicom / FDS", "aliases": "nes fc famicom fds", "standalones": ["NES.emu", "iNES", "Zaxnes", "ClassicBoy Lite", "Phobos", "Omnidroid"], "extra": "Supports .nes, .fds, .zip and .7z", "tag": "6 standalones"},
    {"family": "nintendo", "system": "Game Boy / Color", "aliases": "gb gbc", "standalones": ["GBC.emu", "My OldBoy! Free", "Pizza Boy C Basic", "VGB", "SkyEmu", "Phobos", "Omnidroid"], "extra": "7 independent standalone choices", "tag": "7 standalones"},
    {"family": "nintendo", "system": "Wii U", "aliases": "wiiu wii u", "standalones": ["Cemu Android", "Cidemu"], "extra": "Unpacked title folders (code/*.rpx) · Also cataloged: Cemu Debug", "tag": "2 standalones"},
    {"family": "nintendo", "system": "Virtual Boy", "aliases": "vb virtual boy", "standalones": ["VVb (Virtual Virtual Boy)", "Phobos", "Omnidroid"], "extra": "3 standalone choices + RetroArch mednafen_vb", "tag": "3 standalones"},
    {"family": "sony", "system": "PlayStation 3", "aliases": "ps3", "standalones": ["aPS3e", "ARMSX3"], "extra": "Handles unpacked title folders cleanly from EBOOT.BIN", "tag": "2 standalones"},
    {"family": "sony", "system": "PS Vita", "aliases": "vita psv psvita", "standalones": ["Vita3K"], "extra": "Launches installed titles directly by title ID", "tag": "1 standalone"},
    {"family": "sega", "system": "Sega Saturn", "aliases": "saturn ss", "standalones": ["Yaba Sanshiro 2", "Yaba Sanshiro Z Pro", "Saturn.emu", "Phobos", "Omnidroid"], "extra": "5 standalone choices + RetroArch YabaSanshiro", "tag": "5 standalones"},
    {"family": "sega", "system": "Genesis / Mega Drive", "aliases": "md gen genesis megadrive", "standalones": ["MD.emu", "Pizza Boy SC Basic", "Phobos", "Omnidroid"], "extra": "4 standalone choices including Pizza Boy SC Basic", "tag": "4 standalones"},
    {"family": "sega", "system": "Master System / GG / Sega CD / 32X", "aliases": "sms gg game gear megacd 32x", "standalones": ["MD.emu", "Pizza Boy SC Basic", "Phobos", "Omnidroid"], "extra": "MD.emu also covers SG-1000 · Plus RetroArch Genesis Plus GX / PicoDrive", "tag": "4 standalones"},
    {"family": "sega", "system": "Sega Model 2 & Model 3", "standalones": ["Keisho"], "extra": "Supports .zip and .7z arcade ROM sets", "tag": "1 standalone"},
    {"family": "xbox", "system": "Xbox 360", "standalones": ["X360 Mobile", "XenDroid+", "XenDroid"], "extra": "Supports .xex, .iso and .zar", "tag": "3 standalones"},
    {"family": "xbox", "system": "Original Xbox", "standalones": ["X1 BOX", "hakuX"], "extra": "Direct ISO handoff after emulator firmware setup", "tag": "2 standalones"},
    {"family": "xbox", "system": "Windows & PC Games", "standalones": ["GameNative"], "extra": "Plus built-in shortcuts for Steam Link, Moonlight & Xbox", "tag": "1 cataloged"},
    {"family": "classic", "system": "Java ME (J2ME)", "standalones": ["J2ME Loader", "JL-Mod"], "extra": "Original JAR or linked converted game folders", "tag": "2 standalones"},
    {"family": "classic", "system": "Neo Geo Pocket / Color", "standalones": ["NGP.emu", "Phobos", "Omnidroid"], "extra": "3 standalone choices + RetroArch mednafen_ngp", "tag": "3 standalones"},
    {"family": "classic", "system": "WonderSwan / Color", "standalones": ["Swan.emu", "Phobos", "Omnidroid"], "extra": "3 standalone choices + RetroArch mednafen_wswan", "tag": "3 standalones"},
    {"family": "classic", "system": "PC Engine / TurboGrafx-16 / CD", "aliases": "pce tg16 tgcd turbografx", "standalones": ["PCE.emu", "Phobos", "Omnidroid"], "extra": "Covers PC Engine, SuperGrafx & CD + RetroArch backup", "tag": "3 standalones"},
    {"family": "classic", "system": "Atari 2600 / 7800 / Jaguar / Lynx", "standalones": ["2600.emu", "Lynx.emu", "Phobos", "Omnidroid"], "extra": "Plus RetroArch Stella & Handy backups", "tag": "4 standalones"},
    {"family": "classic", "system": "ColecoVision / Arcadia / V.Smile", "standalones": ["ColEm", "MSX.emu", "DroidArcadia", "D.Smile", "VSmileEmu-Android", "Omnidroid"], "extra": "Dedicated & backup standalone connectors for classic systems", "tag": "6 standalones"},
    {"family": "arcade", "system": "Arcade & Neo Geo", "standalones": ["MAME4droid (Current)", "MAME4droid 0.139u1", "NEO.emu", "Phobos", "Omnidroid"], "extra": "Plus RetroArch FinalBurn Neo backup", "tag": "5 standalones"},
    {"family": "arcade", "system": "ZX Spectrum", "standalones": ["Speccy", "Unreal Speccy Portable", "8-Bit Wonders", "Omnidroid"], "extra": "4 standalone choices + RetroArch Fuse", "tag": "4 standalones"},
    {"family": "arcade", "system": "MSX & SG-1000", "standalones": ["MSX.emu", "fMSX", "Omnidroid"], "extra": "MSX.emu also covers ColecoVision & SG-1000 + RetroArch blueMSX", "tag": "3 standalones"},
    {"family": "arcade", "system": "Commodore 64 / Amiga / Atari ST", "standalones": ["C64.emu", "8-Bit Wonders", "Uae4arm", "Amiberry", "Hataroid", "Omnidroid"], "extra": "8-Bit Wonders adds C64/VIC-20/PET; Amiberry adds Amiga/CD32", "tag": "6 standalones"},
    {"family": "arcade", "system": "ScummVM / Flash / TIC-80 / Symbian", "standalones": ["ScummVM", "Ruffle Android", "SWF Player Free", "Swiff", "TIC-80", "EKA2L1", "EKA2L1-DualStick", "Omnidroid"], "extra": "Play .scummvm, .swf, .tic & N-Gage titles directly", "tag": "8 standalones"}
  ];

  const INITIAL_VISIBLE = 9;
  const grid = document.getElementById('emu-grid');
  const empty = document.getElementById('emu-empty');
  const search = document.getElementById('emu-search');
  const clearBtn = document.getElementById('emu-clear');
  const moreWrap = document.getElementById('emu-more-wrap');
  const moreBtn = document.getElementById('emu-more-btn');
  const buttons = Array.from(document.querySelectorAll('.emu-filter'));
  if (!grid || !search) return;

  let family = 'all';
  let expanded = false;

  function render() {
    const q = (search.value || '').trim().toLowerCase();
    if (clearBtn) clearBtn.hidden = q.length === 0;
    const list = DATA.filter(item => {
      if (family === 'multi' && item.standalones.length < 2) return false;
      if (family !== 'all' && family !== 'multi' && item.family !== family) return false;
      if (!q) return true;
      const hay = (item.system + ' ' + (item.aliases || '') + ' ' + item.standalones.join(' ') + ' ' + item.extra).toLowerCase();
      return hay.includes(q);
    });

    const autoExpand = q.length > 0 || family !== 'all';
    const visible = (!autoExpand && !expanded && list.length > INITIAL_VISIBLE)
      ? list.slice(0, INITIAL_VISIBLE)
      : list;

    grid.innerHTML = visible.map(item => {
      const singleCls = item.standalones.length <= 1 ? ' single' : '';
      const pills = item.standalones.map(e => `<span class="emu-pill">${e}</span>`).join('');
      return `<article class="emu-card">
        <div class="emu-card-top"><h3>${item.system}</h3><span class="emu-badge${singleCls}">${item.tag}</span></div>
        <div class="emu-pills">${pills}</div>
        <p class="emu-note">${item.extra}</p>
      </article>`;
    }).join('');

    if (empty) empty.hidden = list.length > 0;
    if (moreWrap && moreBtn) {
      const showToggle = !autoExpand && list.length > INITIAL_VISIBLE;
      moreWrap.hidden = !showToggle;
      if (showToggle) {
        moreBtn.textContent = expanded
          ? 'Show fewer systems'
          : `Show all ${list.length} systems (+${list.length - INITIAL_VISIBLE} more)`;
        moreBtn.setAttribute('aria-expanded', String(expanded));
      }
    }
  }

  buttons.forEach(btn => btn.addEventListener('click', () => {
    family = btn.dataset.family;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    render();
  }));
  search.addEventListener('input', render);
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      search.value = '';
      search.focus();
      render();
    });
  }
  if (moreBtn) {
    moreBtn.addEventListener('click', () => {
      expanded = !expanded;
      render();
    });
  }
  render();
})();
