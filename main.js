/* ==========================================================================
   Shivanshu — personal site behaviour
   Theme toggle, scroll reveal, sticky header, copy-to-clipboard.
   ========================================================================== */

(() => {
  'use strict';

  const root = document.documentElement;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Theme ---------- */

  const THEME_KEY = 'shivanshu-theme';
  const toggle = document.getElementById('themeToggle');

  const storedTheme = (() => {
    try { return localStorage.getItem(THEME_KEY); } catch { return null; }
  })();

  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  // The inline <head> script already picked a theme; reuse it so nothing flips on load.
  const initialTheme =
    root.getAttribute('data-theme') || storedTheme || (systemDark ? 'dark' : 'light');

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0e1014' : '#f7f5f0');
    if (toggle) {
      toggle.setAttribute('aria-pressed', String(theme === 'dark'));
      toggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    }
  };

  applyTheme(initialTheme);

  if (toggle) {
    toggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch { /* private mode */ }
    });
  }

  /* ---------- Year ---------- */

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Sticky header shadow ---------- */

  const header = document.querySelector('.site-header');
  const onScroll = () => {
    if (header) header.classList.toggle('is-stuck', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Reveal on scroll ---------- */

  const revealItems = document.querySelectorAll('.reveal');

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );
    revealItems.forEach((el) => observer.observe(el));
  }

  /* ---------- Copy email ---------- */

  const copyBtn = document.getElementById('copyEmail');
  const copyLabel = document.getElementById('copyEmailLabel');
  const copyStatus = document.getElementById('copyStatus');

  const legacyCopy = (text) => {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    document.body.removeChild(field);
    return ok;
  };

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || '';
      let copied = false;

      try {
        await navigator.clipboard.writeText(email);
        copied = true;
      } catch {
        copied = legacyCopy(email);
      }

      const message = copied ? 'Email address copied.' : 'Couldn’t copy — the address is ' + email;

      if (copyStatus) copyStatus.textContent = message;

      if (copyLabel && copied) {
        const original = copyLabel.textContent;
        copyLabel.textContent = 'Copied!';
        copyBtn.classList.add('is-done');
        window.setTimeout(() => {
          copyLabel.textContent = original;
          copyBtn.classList.remove('is-done');
        }, 2200);
      }
    });
  }
})();
