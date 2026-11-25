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
  const views = {
    library: { title: 'The Library', alt: 'Library with fictional Astral Courier and Cloud Harbor Dash covers', caption: 'The Library · GoldenAge Retro' },
    search: { title: 'Typed Library search', alt: 'Orbit typed into Library search returns the fictional game Deep Orbit', caption: 'Search · GoldenAge Retro' },
    themes: { title: 'Midnight Arcade — a custom GoldenAge look', alt: 'Actual Thor Library with Midnight Arcade indigo panels, amber controls and seaside artwork; fictional demo covers', caption: 'Midnight Arcade · GoldenAge Retro', note: 'A custom look captured in GoldenAge Retro with fictional demonstration content.' },
    settings: { title: 'Library and files settings', alt: 'The actual Library and files settings page', caption: 'Settings · GoldenAge Retro' }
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
        link.dataset.note = view.note || 'Genuine GoldenAge Retro interface with fictional demonstration content.';
      }
    });
    options.addEventListener('keydown', e => {
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) return;
      const buttons = [...options.querySelectorAll('button')], i = buttons.indexOf(document.activeElement);
      if (i < 0) return;
      e.preventDefault();
      const next = e.key === 'Home' ? 0 : e.key === 'End' ? buttons.length - 1 : (i + (['ArrowRight', 'ArrowDown'].includes(e.key) ? 1 : -1) + buttons.length) % buttons.length;
      buttons[next].focus();
      buttons[next].click();
    });
  }
  const viewer = document.querySelector('#image-viewer'), image = document.querySelector('#viewer-image');
  let returnFocus = null;
  if (viewer && typeof viewer.showModal === 'function') {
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
      image.src = trigger.href;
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
    viewer.addEventListener('close', () => { document.body.classList.remove('viewer-open'); returnFocus?.focus(); });
    image.addEventListener('error', () => {
      image.classList.add('is-error');
      document.querySelector('#viewer-note').textContent = 'This image could not load. Close this view and try again.';
    });
  }
})();
