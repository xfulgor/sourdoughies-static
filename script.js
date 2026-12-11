/**
 * SourDoughies — Static Showcase interactions
 * - Hero crossfade slideshow
 * - Mobile nav drawer
 * - Accessible gallery lightbox (click + Esc / Left / Right keys)
 */
(() => {
  'use strict';

  // 1. Mobile navigation toggle
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const open = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.textContent = open ? 'Close' : 'Menu';
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.textContent = 'Menu';
      });
    });
  }

  // 2. Hero slideshow (respects reduced motion)
  const slides = Array.from(document.querySelectorAll('.hero__slide'));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (slides.length > 1 && !prefersReduced) {
    let idx = 0;
    window.setInterval(() => {
      slides[idx].classList.remove('is-active');
      idx = (idx + 1) % slides.length;
      slides[idx].classList.add('is-active');
    }, 6000);
  }

  // 3. Gallery lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');
  const tiles = Array.from(document.querySelectorAll('.gallery-tile'));

  if (lightbox && lightboxImg && lightboxCaption && tiles.length > 0) {
    let current = 0;
    let lastTrigger = null;

    const show = (index) => {
      current = (index + tiles.length) % tiles.length;
      const tile = tiles[current];
      const img = tile.querySelector('img');
      if (!img) return;
      lightboxImg.src = img.getAttribute('src') || '';
      lightboxImg.alt = img.getAttribute('alt') || '';
      lightboxCaption.textContent = tile.dataset.caption || img.getAttribute('alt') || '';
    };

    const open = (index, trigger) => {
      lastTrigger = trigger || null;
      show(index);
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    };

    const close = () => {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastTrigger) lastTrigger.focus();
    };

    tiles.forEach((tile, i) => {
      tile.addEventListener('click', () => open(i, tile));
    });

    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn) prevBtn.addEventListener('click', () => show(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => show(current + 1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) close();
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(current - 1);
      if (e.key === 'ArrowRight') show(current + 1);
    });
  }
})();
