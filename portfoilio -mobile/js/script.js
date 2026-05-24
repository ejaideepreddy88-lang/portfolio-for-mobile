/**
 * portfolio/js/script.js  v2
 * Handles: theme toggle, mobile nav, form validation,
 *          project filtering, animations, smooth scroll
 */

'use strict';

/* ─────────────────────────────────────────
   THEME — Light / Dark with localStorage
   ───────────────────────────────────────── */
function initTheme() {
  const root     = document.documentElement;
  const toggle   = document.getElementById('theme-toggle');
  const stored   = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  // Apply stored or OS preference
  const theme = stored || (prefersDark ? 'dark' : 'light');
  root.setAttribute('data-theme', theme);

  if (!toggle) return;

  toggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    toggle.setAttribute('aria-label', next === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    announceToSR(`Switched to ${next} mode`);
  });

  // Sync with OS changes (when no manual override)
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      root.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    }
  });
}

/* ─────────────────────────────────────────
   MOBILE NAVIGATION
   ───────────────────────────────────────── */
function initMobileNav() {
  const menuToggle  = document.querySelector('.menu-toggle');
  const navigation  = document.querySelector('.primary-nav');
  const overlay     = document.querySelector('.page-overlay');

  if (!menuToggle || !navigation) return;

  function openMenu() {
    navigation.classList.add('nav-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close navigation menu');
    if (overlay) overlay.classList.add('overlay-visible');
    document.body.classList.add('menu-open');
    // Focus first nav link
    const firstLink = navigation.querySelector('.nav-link');
    if (firstLink) firstLink.focus();
  }

  function closeMenu() {
    navigation.classList.remove('nav-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
    if (overlay) overlay.classList.remove('overlay-visible');
    document.body.classList.remove('menu-open');
  }

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    isOpen ? closeMenu() : openMenu();
  });

  // Close on nav link click
  navigation.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on overlay click
  if (overlay) overlay.addEventListener('click', closeMenu);

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuToggle.focus();
    }
  });

  // Close on resize above breakpoint
  const mq = window.matchMedia('(min-width: 768px)');
  mq.addEventListener('change', (e) => { if (e.matches) closeMenu(); });
}

/* ─────────────────────────────────────────
   PROJECT FILTER
   ───────────────────────────────────────── */
function initProjectFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards      = document.querySelectorAll('.project-card[data-category]');
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      cards.forEach(card => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.hidden = !show;
        card.setAttribute('aria-hidden', String(!show));

        // Re-trigger entrance animation
        if (show) {
          card.style.animation = 'none';
          void card.offsetWidth; // reflow
          card.style.animation = '';
        }
      });

      const visibleCount = [...cards].filter(c => !c.hidden).length;
      announceToSR(`Showing ${visibleCount} project${visibleCount !== 1 ? 's' : ''}`);
    });
  });
}

/* ─────────────────────────────────────────
   CONTACT FORM VALIDATION
   ───────────────────────────────────────── */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const statusEl = document.getElementById('form-status');

  const validators = {
    name:    { validate: v => v.trim().length >= 2,          message: 'Name must be at least 2 characters.' },
    email:   { validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), message: 'Please enter a valid email address.' },
    subject: { validate: v => v.trim().length >= 4,          message: 'Subject must be at least 4 characters.' },
    message: { validate: v => v.trim().length >= 20,         message: 'Message must be at least 20 characters.' }
  };

  function getErrorEl(field) { return document.getElementById(`${field.id}-error`); }

  function validateField(field) {
    const rule  = validators[field.id];
    if (!rule) return true;
    const valid = rule.validate(field.value);
    const err   = getErrorEl(field);
    field.setAttribute('aria-invalid', String(!valid));
    if (err) err.textContent = valid ? '' : rule.message;
    return valid;
  }

  Object.keys(validators).forEach(id => {
    const field = form.querySelector(`#${id}`);
    if (!field) return;
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') validateField(field);
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fields  = Object.keys(validators).map(id => form.querySelector(`#${id}`)).filter(Boolean);
    const isValid = fields.every(validateField);

    if (!isValid) {
      const first = fields.find(f => f.getAttribute('aria-invalid') === 'true');
      if (first) first.focus();
      announceToSR('Form has errors. Please correct them and try again.');
      return;
    }

    const btn = form.querySelector('[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Sending…';

    await new Promise(r => setTimeout(r, 1200));

    if (statusEl) {
      statusEl.className = 'form-status success';
      statusEl.innerHTML = '<span aria-hidden="true">✓</span> Message sent! I\'ll reply within 24 hours.';
      statusEl.setAttribute('role', 'status');
      statusEl.setAttribute('aria-live', 'polite');
      statusEl.removeAttribute('hidden');
      statusEl.focus();
    }

    form.reset();
    btn.disabled    = false;
    btn.textContent = 'Send Message';
  });
}

/* ─────────────────────────────────────────
   LIVE REGION — Screen Reader Announcer
   ───────────────────────────────────────── */
let srLiveRegion;
function announceToSR(message) {
  if (!srLiveRegion) {
    srLiveRegion = document.createElement('div');
    srLiveRegion.setAttribute('role', 'status');
    srLiveRegion.setAttribute('aria-live', 'polite');
    srLiveRegion.setAttribute('aria-atomic', 'true');
    srLiveRegion.className = 'sr-only';
    document.body.appendChild(srLiveRegion);
  }
  srLiveRegion.textContent = '';
  setTimeout(() => { srLiveRegion.textContent = message; }, 50);
}

/* ─────────────────────────────────────────
   INTERSECTION OBSERVER — Animate In
   ───────────────────────────────────────── */
function initScrollAnimations() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Show all elements without animation
    document.querySelectorAll('[data-animate]').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  const targets = document.querySelectorAll('[data-animate]');
  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        entry.target.style.opacity  = '';
        entry.target.style.transform = '';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => observer.observe(el));
}

/* ─────────────────────────────────────────
   CURRENT YEAR
   ───────────────────────────────────────── */
function initYear() {
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
}

/* ─────────────────────────────────────────
   SMOOTH ANCHOR SCROLL
   ───────────────────────────────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id     = link.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });
}

/* ─────────────────────────────────────────
   HEADER SCROLL SHADOW
   ───────────────────────────────────────── */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const observer = new IntersectionObserver(
    ([entry]) => header.classList.toggle('header-scrolled', !entry.isIntersecting),
    { rootMargin: '-1px 0px 0px 0px', threshold: 0 }
  );

  // Observe a sentinel element at the top of the page
  const sentinel = document.createElement('div');
  sentinel.setAttribute('aria-hidden', 'true');
  sentinel.style.cssText = 'position:absolute;top:0;left:0;height:1px;width:1px;pointer-events:none;';
  document.body.prepend(sentinel);
  observer.observe(sentinel);
}

/* ─────────────────────────────────────────
   INJECT THEME TOGGLE BUTTON (if not in HTML)
   ───────────────────────────────────────── */
function injectThemeToggle() {
  if (document.getElementById('theme-toggle')) return;

  const headerInner = document.querySelector('.header-inner');
  if (!headerInner) return;

  const btn = document.createElement('button');
  btn.id   = 'theme-toggle';
  btn.className    = 'theme-toggle';
  btn.setAttribute('aria-label', 'Switch to light mode');
  btn.setAttribute('type', 'button');
  btn.innerHTML = `
    <svg class="icon-moon" width="16" height="16" viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="2" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
    <svg class="icon-sun" width="16" height="16" viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="2" aria-hidden="true">
      <circle cx="12" cy="12" r="5"/>
      <line x1="12" y1="1" x2="12" y2="3"/>
      <line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1" y1="12" x2="3" y2="12"/>
      <line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
  `;

  // Insert before the menu toggle (mobile) or after the nav
  const menuToggle = headerInner.querySelector('.menu-toggle');
  if (menuToggle) {
    headerInner.insertBefore(btn, menuToggle);
  } else {
    headerInner.appendChild(btn);
  }
}

/* ─────────────────────────────────────────
   INIT
   ───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  injectThemeToggle();
  initTheme();
  initMobileNav();
  initProjectFilter();
  initContactForm();
  initScrollAnimations();
  initYear();
  initSmoothScroll();
  initHeaderScroll();
});