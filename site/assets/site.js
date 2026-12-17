/*
 * Goldenage Retro
 * Copyright © 2026 Doug Trier
 *
 * Licensed under the Apache License, Version 2.0.
 * See the LICENSE file in the project root for license information.
 * SPDX-License-Identifier: Apache-2.0
 */
(() => {
  'use strict';

  // Mobile header navigation menu
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  if (toggle && nav) {
    toggle.hidden = false;
    nav.classList.add('js-menu');
    const closeMenu = () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    };
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); toggle.focus(); }
    });
    window.matchMedia('(min-width:801px)').addEventListener('change', closeMenu);
  }

  // Keep the walkthrough on the selected view until the reader chooses another.
  const hop = document.querySelector('#the-hop');
  if (hop) {
    const choices = hop.querySelector('.hop-choices');
    const buttons = choices.querySelectorAll('button');
    choices.addEventListener('click', event => {
      const selected = event.target.closest('button');
      if (!selected) return;
      for (const button of buttons) {
        const active = button === selected;
        button.setAttribute('aria-pressed', String(active));
        document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
      }
    });
    choices.hidden = false;
  }

  // Interactive 6-view real-hardware screenshot gallery
  const views = {
    library: {
      title: 'The Library',
      alt: 'Library with fictional Astral Courier and Cloud Harbor Dash covers',
      caption: 'The Library · Cover wall & instant platform filtering',
      note: 'Genuine GoldenAge Retro interface with fictional demonstration content.'
    },
    'lower-deck': {
      title: 'Dual-Screen Lower Command Deck',
      alt: 'AYN Thor lower 3.92-inch display running the Polished Neon-Gold Settings Navigator command deck',
      caption: 'Lower Command Deck · Polished Neon-Gold touch controls on AYN Thor',
      note: 'Actual AYN Thor dual-screen capture running GoldenAge Retro with Polished Neon-Gold controls.'
    },
    'manual-glass': {
      title: 'Midnight Glass Manual & Context Help',
      alt: 'AYN Thor upper display showing the Midnight Glass offline Manual with Neon-Gold navigation tabs',
      caption: 'Offline Manual · Searchable guide & Follow Settings on AYN Thor',
      note: 'Actual AYN Thor capture of the built-in Midnight Glass offline Manual.'
    },
    'emulators-hub': {
      title: 'Emulators & Cores Hub',
      alt: 'AYN Thor showing 72 installed emulators and 33 verified RetroArch cores with Obtainium Sources and BIOS shortcuts',
      caption: 'Emulators & Cores · Auto-detected standalone players & RetroArch cores',
      note: 'Actual AYN Thor capture of the Emulators & Cores Settings Hub.'
    },
    onboarding: {
      title: 'Quick-Scan First-Run Setup',
      alt: 'GoldenAge Retro Quick-Scan setup card with Scan internal storage, Choose another folder, and Emulators Hub',
      caption: 'First-Run Setup · One-tap ROM folder approval & Emulators Hub',
      note: 'Actual capture of the Quick-Scan first-run setup experience.'
    },
    settings: {
      title: 'Settings & Controller Bar',
      alt: 'AYN Thor showing Midnight Glass Settings tiles, Emulators & Cores button, Neon-Gold tabs, and L1/R1 gamepad hint bar',
      caption: 'Settings · Midnight Glass tiles & L1/R1 bumper navigation',
      note: 'Actual AYN Thor capture of Settings with Midnight Glass tiles and gamepad hint bar.'
    }
  };

  const options = document.querySelector('.gallery-options');
  const mainImage = document.querySelector('#gallery-image');
  if (options && mainImage) {
    options.hidden = false;
    options.addEventListener('click', e => {
      const button = e.target.closest('button[data-view]');
      if (!button) return;
      const name = button.dataset.view, view = views[name];
      if (!view) return;
      const url = 'assets/images/' + name + '-1280.webp';
      mainImage.alt = view.alt;
      mainImage.srcset = 'assets/images/' + name + '-640.webp 640w, ' + url + ' 1280w';
      mainImage.src = url;
      document.querySelector('#gallery-caption').textContent = view.caption;
      options.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      for (const link of [document.querySelector('#gallery-image-link'), document.querySelector('#gallery-open')]) {
        link.href = url;
        link.dataset.title = view.title;
        link.dataset.note = view.note;
      }
    });
    options.addEventListener('keydown', e => {
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) return;
      const buttons = [...options.querySelectorAll('button')], i = buttons.indexOf(document.activeElement);
      if (i < 0) return;
      e.preventDefault();
      const next = e.key === 'Home' ? 0 : e.key === 'End' ? buttons.length - 1
        : (i + (['ArrowRight', 'ArrowDown'].includes(e.key) ? 1 : -1) + buttons.length) % buttons.length;
      buttons[next].focus();
      buttons[next].click();
    });
  }

  // Mobile competitor pill switcher for #compare matrix (zero horizontal slicing on phones)
  const cmpSwitcher = document.querySelector('.compare-mobile-switcher');
  const cmpTable = document.querySelector('.compare-matrix');
  if (cmpSwitcher && cmpTable) {
    cmpSwitcher.addEventListener('click', e => {
      const btn = e.target.closest('button[data-vs]');
      if (!btn) return;
      const vs = btn.dataset.vs;
      cmpTable.dataset.mobileVs = vs;
      cmpSwitcher.querySelectorAll('button[data-vs]').forEach(b => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
    });
  }

  // One-click Copy SHA-256 button
  const copyBtn = document.querySelector('#copy-sha256');
  const shaCode = document.querySelector('#release-sha256');
  if (copyBtn && shaCode) {
    copyBtn.addEventListener('click', async () => {
      const hash = (shaCode.dataset.fullHash || shaCode.textContent || '').replace(/\s+/g, '');
      const original = copyBtn.dataset.label || 'Copy SHA-256';
      try {
        await navigator.clipboard.writeText(hash);
        copyBtn.textContent = 'Copied ✓';
        copyBtn.classList.add('is-copied');
      } catch (_) {
        const range = document.createRange();
        range.selectNodeContents(shaCode);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        copyBtn.textContent = 'Selected';
      }
      window.setTimeout(() => {
        copyBtn.textContent = original;
        copyBtn.classList.remove('is-copied');
      }, 2200);
    });
  }

  // Accessible Lightbox / Hardware Profile Modal (prevents empty top strip while loading)
  const viewer = document.querySelector('#image-viewer');
  const image = document.querySelector('#viewer-image');
  const mediaBox = document.querySelector('.viewer-media');
  let returnFocus = null;
  if (viewer && image && typeof viewer.showModal === 'function') {
    const syncMedia = () => {
      if (!mediaBox) return;
      const ok = image.complete && image.naturalWidth > 0 && !image.classList.contains('is-error');
      mediaBox.classList.toggle('is-ready', ok);
    };
    image.addEventListener('load', syncMedia);
    image.addEventListener('error', () => {
      image.classList.add('is-error');
      if (mediaBox) mediaBox.classList.remove('is-ready');
      document.querySelector('#viewer-note').textContent = 'This image could not load. Close this view and try again.';
    });

    document.addEventListener('click', e => {
      const trigger = e.target.closest('a[data-enlarge]');
      if (!trigger || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      returnFocus = trigger;
      const source = trigger.querySelector('img');
      document.querySelector('#viewer-title').textContent = trigger.dataset.title || 'Application screenshot';
      document.querySelector('#viewer-note').textContent = trigger.dataset.note || '';
      image.alt = source?.alt || trigger.dataset.title || 'Actual GoldenAge Retro capture';
      image.classList.remove('is-error');
      if (mediaBox) mediaBox.classList.remove('is-ready');
      image.src = trigger.href;
      syncMedia();
      const profile = document.querySelector('#viewer-profile');
      const template = trigger.querySelector('template.hardware-profile');
      profile.replaceChildren();
      profile.hidden = !template;
      viewer.classList.toggle('device-viewer', Boolean(template));
      if (template) profile.append(template.content.cloneNode(true));
      viewer.showModal();
      viewer.scrollTop = 0;
      document.body.classList.add('viewer-open');
      document.querySelector('#viewer-close').focus();
    });

    document.querySelector('#viewer-close').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', e => {
      if (e.target !== viewer) return;
      const r = viewer.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) viewer.close();
    });
    viewer.addEventListener('close', () => {
      document.body.classList.remove('viewer-open');
      const profile = document.querySelector('#viewer-profile');
      if (profile) { profile.replaceChildren(); profile.hidden = true; }
      returnFocus?.focus();
    });
  }
})();
