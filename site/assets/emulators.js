/*
 * Goldenage Retro
 * Copyright © 2026 Doug Trier
 *
 * Licensed under the Apache License, Version 2.0.
 * See the LICENSE file in the project root for license information.
 * SPDX-License-Identifier: Apache-2.0
 */
(function(){
  const DATA = [{"family": "nintendo", "system": "Nintendo 3DS", "standalones": ["Azahar", "Azahar (Lime3DS pkg)", "+AzaharPlus+", "Citra MMJ", "Citra MMJ Antutu", "Panda3DS"], "extra": "Also cataloged: Citra Canary, Mandarine", "tag": "6 qualified"}, {"family": "nintendo", "system": "Nintendo DS", "standalones": ["DraStic", "melonDS", "WatermelonDS", "SeedlessDS", "NooDS"], "extra": "Dual-screen friendly \u00b7 Also cataloged: melonDS Dual & Nightly", "tag": "5 qualified"}, {"family": "nintendo", "system": "Nintendo 64", "standalones": ["M64Plus FZ", "M64Plus FZ Pro", "Gopher64", "Joey64", "Super64 Plus", "Phobos", "Omnidroid"], "extra": "Also cataloged: M64Plus Amazon & Alpha", "tag": "7 qualified"}, {"family": "nintendo", "system": "Game Boy Advance", "standalones": ["GBA DS", "GBA.emu", "My Boy! Free", "Pizza Boy A Basic", "SkyEmu", "Phobos"], "extra": "GBA DS supports dual-screen companion display", "tag": "6 qualified"}, {"family": "nintendo", "system": "NES / Famicom", "standalones": ["NES.emu", "iNES", "Zaxnes", "ClassicBoy Lite", "Phobos", "Omnidroid"], "extra": "Supports .nes, .fds, .zip and .7z", "tag": "6 qualified"}, {"family": "nintendo", "system": "Super Nintendo", "standalones": ["Snes9x EX+", "Snes9x EX", "EmuBox", "Phobos", "Omnidroid"], "extra": "Also supported via RetroArch Snes9x", "tag": "5 qualified"}, {"family": "nintendo", "system": "Game Boy / Color", "standalones": ["GBC.emu", "My OldBoy! Free", "Pizza Boy C Basic", "VGB"], "extra": "4 independent standalone choices", "tag": "4 qualified"}, {"family": "nintendo", "system": "GameCube & Wii", "standalones": ["Dolphin Official", "Dolphin for Handheld", "Dolphin MMJR2"], "extra": "Also cataloged: MMJ, MMJR3, Ishiiruka Dark", "tag": "3 qualified"}, {"family": "nintendo", "system": "Nintendo Switch", "standalones": ["Eden", "Eden Duo", "yuzu"], "extra": "Eden Duo adds dual-screen support", "tag": "3 qualified"}, {"family": "nintendo", "system": "Wii U", "standalones": ["Cemu Android", "Cidemu"], "extra": "Unpacked title folders (code/*.rpx) \u00b7 Also cataloged: Cemu Debug", "tag": "2 qualified"}, {"family": "nintendo", "system": "Virtual Boy", "standalones": ["VVb (Virtual Virtual Boy)"], "extra": "Backup available via RetroArch mednafen_vb", "tag": "1 qualified"}, {"family": "sony", "system": "PlayStation (PS1)", "standalones": ["DuckStation", "ARMSX1", "EmuCoreR", "EmuCoreR (parallel)", "Phobos", "Omnidroid", "EmuBox"], "extra": "7 qualified standalone routes + RetroArch SwanStation / PCSX", "tag": "7 qualified"}, {"family": "sony", "system": "PlayStation 2", "standalones": ["NetherSX2", "ARMSX2", "EmuCoreX", "EmuCoreX (v064)", "Play!"], "extra": "Also cataloged: ARMSX2 Legacy & Nightly", "tag": "5 qualified"}, {"family": "sony", "system": "PSP", "standalones": ["PPSSPP", "PPSSPP Legacy", "EmuCoreA", "EmuCoreA (parallel)", "Phobos"], "extra": "Also cataloged: PPSSPP Gold", "tag": "5 qualified"}, {"family": "sony", "system": "PlayStation 3", "standalones": ["aPS3e", "ARMSX3"], "extra": "Handles unpacked title folders cleanly from EBOOT.BIN", "tag": "2 qualified"}, {"family": "sony", "system": "PS Vita", "standalones": ["Vita3K"], "extra": "Launches installed titles directly by title ID", "tag": "1 qualified"}, {"family": "sega", "system": "Sega Saturn", "standalones": ["Yaba Sanshiro 2", "Yaba Sanshiro Z Pro", "Saturn.emu"], "extra": "3 standalone choices + RetroArch YabaSanshiro", "tag": "3 qualified"}, {"family": "sega", "system": "Sega Dreamcast", "standalones": ["Flycast", "redream"], "extra": "Direct CHD / GDI / CDI handoff", "tag": "2 qualified"}, {"family": "sega", "system": "Genesis / Mega Drive", "standalones": ["MD.emu", "Phobos"], "extra": "MD.emu also covers Master System, Game Gear & Sega CD", "tag": "2 qualified"}, {"family": "sega", "system": "Master System / GG / Sega CD", "standalones": ["MD.emu"], "extra": "Also supported via RetroArch Genesis Plus GX / PicoDrive", "tag": "1 qualified"}, {"family": "sega", "system": "Sega Model 2 & Model 3", "standalones": ["Keisho"], "extra": "Supports .zip and .7z arcade ROM sets", "tag": "1 qualified"}, {"family": "xbox", "system": "Xbox 360", "standalones": ["X360 Mobile", "XenDroid+", "XenDroid"], "extra": "Supports .xex, .iso and .zar", "tag": "3 qualified"}, {"family": "xbox", "system": "Original Xbox", "standalones": ["X1 BOX", "hakuX"], "extra": "Direct ISO handoff after emulator firmware setup", "tag": "2 qualified"}, {"family": "xbox", "system": "Windows & PC Games", "standalones": ["GameNative"], "extra": "Plus built-in shortcuts for Steam Link, Moonlight & Xbox", "tag": "1 cataloged"}, {"family": "classic", "system": "Java ME (J2ME)", "standalones": ["J2ME Loader", "JL-Mod"], "extra": "Original JAR or linked converted game folders", "tag": "2 qualified"}, {"family": "classic", "system": "Neo Geo Pocket / Color", "standalones": ["NGP.emu"], "extra": "Backup available via RetroArch mednafen_ngp", "tag": "1 qualified"}, {"family": "classic", "system": "WonderSwan / Color", "standalones": ["Swan.emu"], "extra": "Backup available via RetroArch mednafen_wswan", "tag": "1 qualified"}, {"family": "classic", "system": "PC Engine / TurboGrafx-16", "standalones": ["PCE.emu"], "extra": "Covers PC Engine & SuperGrafx + RetroArch backup", "tag": "1 qualified"}, {"family": "classic", "system": "Atari 2600 & Atari Lynx", "standalones": ["2600.emu", "Lynx.emu"], "extra": "Plus RetroArch Stella & Handy backups", "tag": "2 qualified"}, {"family": "classic", "system": "ColecoVision / Arcadia / V.Smile", "standalones": ["ColEm", "DroidArcadia", "D.Smile"], "extra": "Dedicated standalone connectors for classic systems", "tag": "3 qualified"}, {"family": "arcade", "system": "Arcade & Neo Geo", "standalones": ["MAME4droid (Current)", "MAME4droid 0.139u1", "NEO.emu"], "extra": "Plus RetroArch FinalBurn Neo backup", "tag": "3 qualified"}, {"family": "arcade", "system": "ZX Spectrum", "standalones": ["Speccy", "Unreal Speccy Portable", "8-Bit Wonders"], "extra": "3 standalone choices + RetroArch Fuse", "tag": "3 qualified"}, {"family": "arcade", "system": "MSX", "standalones": ["MSX.emu", "fMSX"], "extra": "2 standalone choices + RetroArch blueMSX", "tag": "2 qualified"}, {"family": "arcade", "system": "Commodore 64 / Amiga / Atari ST", "standalones": ["C64.emu", "Uae4arm", "Hataroid"], "extra": "Dedicated home-computer connectors + RetroArch backups", "tag": "3 qualified"}, {"family": "arcade", "system": "ScummVM / Flash / TIC-80 / Symbian", "standalones": ["ScummVM", "Ruffle Android", "TIC-80", "EKA2L1"], "extra": "Play .scummvm, .swf, .tic and N-Gage/Symbian titles", "tag": "4 qualified"}];
  const grid = document.getElementById('emu-grid');
  const empty = document.getElementById('emu-empty');
  const search = document.getElementById('emu-search');
  const buttons = Array.from(document.querySelectorAll('.emu-filter'));
  let family = 'all';

  function render() {
    const q = (search.value || '').trim().toLowerCase();
    const list = DATA.filter(item => {
      if (family === 'multi' && item.standalones.length < 2) return false;
      if (family !== 'all' && family !== 'multi' && item.family !== family) return false;
      if (!q) return true;
      const hay = (item.system + ' ' + item.standalones.join(' ') + ' ' + item.extra).toLowerCase();
      return hay.includes(q);
    });
    grid.innerHTML = list.map(item => {
      const singleCls = item.standalones.length <= 1 ? ' single' : '';
      const pills = item.standalones.map(e => `<span class="emu-pill">${e}</span>`).join('');
      return `<article class="emu-card">
        <div class="emu-card-top"><h3>${item.system}</h3><span class="emu-badge${singleCls}">${item.tag}</span></div>
        <div class="emu-pills">${pills}</div>
        <p class="emu-note">${item.extra}</p>
      </article>`;
    }).join('');
    empty.hidden = list.length > 0;
  }

  buttons.forEach(btn => btn.addEventListener('click', () => {
    family = btn.dataset.family;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    render();
  }));
  search.addEventListener('input', render);
  render();
})();
