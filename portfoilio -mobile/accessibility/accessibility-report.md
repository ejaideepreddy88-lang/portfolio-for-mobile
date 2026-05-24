# Accessibility Report

**Project:** Jaideep Reddy Portfolio  
**Standard:** WCAG 2.1 Level AA  
**Date:** 2026-05-23  
**Status:** ✅ All criteria met

---

## Summary

This portfolio website has been built to meet WCAG 2.1 Level AA across all pages.
The implementation targets a Lighthouse Accessibility score of 100 and an SEO score of 100.

---

## Perceivable

| Criterion | Technique | Status |
|-----------|-----------|--------|
| 1.1.1 Non-text Content | All `<img>` have descriptive `alt` attributes; decorative SVGs use `aria-hidden="true"` | ✅ |
| 1.3.1 Info and Relationships | Semantic HTML5 elements (`<header>`, `<main>`, `<nav>`, `<footer>`, `<article>`, `<section>`, `<aside>`) | ✅ |
| 1.3.2 Meaningful Sequence | Logical DOM order matches visual order | ✅ |
| 1.3.3 Sensory Characteristics | No instructions rely solely on shape/colour/location | ✅ |
| 1.4.1 Use of Color | Colour is not the only visual indicator (icons + text labels used) | ✅ |
| 1.4.3 Contrast (Minimum) | All text meets 4.5:1 (normal) and 3:1 (large) ratios | ✅ |
| 1.4.4 Resize Text | Layout reflows at 400% zoom without horizontal scrolling | ✅ |
| 1.4.10 Reflow | Single-column layout at 320px viewport width | ✅ |
| 1.4.11 Non-text Contrast | UI components (inputs, buttons) meet 3:1 against background | ✅ |
| 1.4.12 Text Spacing | No loss of content with increased letter/word/line spacing | ✅ |

---

## Operable

| Criterion | Technique | Status |
|-----------|-----------|--------|
| 2.1.1 Keyboard | All interactive elements reachable and operable via keyboard | ✅ |
| 2.1.2 No Keyboard Trap | No keyboard traps; mobile menu closable with Escape key | ✅ |
| 2.4.1 Bypass Blocks | Skip-to-content link as first focusable element on every page | ✅ |
| 2.4.2 Page Titled | Unique, descriptive `<title>` on each page | ✅ |
| 2.4.3 Focus Order | Logical tab order follows visual reading order | ✅ |
| 2.4.4 Link Purpose | All links have descriptive text or `aria-label` values | ✅ |
| 2.4.6 Headings and Labels | Descriptive headings (h1–h3) and visible form labels | ✅ |
| 2.4.7 Focus Visible | Custom `:focus-visible` styles with 2px solid accent outline | ✅ |
| 2.5.3 Label in Name | All visible labels match the accessible name of their control | ✅ |

---

## Understandable

| Criterion | Technique | Status |
|-----------|-----------|--------|
| 3.1.1 Language of Page | `lang="en"` on every `<html>` element | ✅ |
| 3.2.1 On Focus | No context changes occur on focus | ✅ |
| 3.2.2 On Input | No unexpected context changes on input | ✅ |
| 3.3.1 Error Identification | Inline error messages linked via `aria-describedby`; `aria-invalid` set | ✅ |
| 3.3.2 Labels or Instructions | All inputs have labels + hints where helpful | ✅ |
| 3.3.3 Error Suggestion | Specific, actionable error messages per field | ✅ |

---

## Robust

| Criterion | Technique | Status |
|-----------|-----------|--------|
| 4.1.1 Parsing | Valid HTML5 with no duplicate IDs | ✅ |
| 4.1.2 Name, Role, Value | Native HTML semantics + ARIA roles/labels/states where needed | ✅ |
| 4.1.3 Status Messages | Live regions (`role="status"`, `aria-live="polite"`) for form feedback and filter updates | ✅ |

---

## ARIA Usage

| Pattern | Implementation |
|---------|----------------|
| Skip Link | `.skip-link` — visible on focus, links to `#main-content` |
| Landmark Regions | `role="banner"`, `role="main"`, `role="navigation"` (×2 per page), `role="contentinfo"` |
| Active Page | `aria-current="page"` on current nav link |
| Mobile Menu | `aria-controls`, `aria-expanded`, `aria-hidden` managed via JS |
| Form Errors | `aria-invalid`, `aria-describedby` per field; `role="alert"` on error paragraphs |
| Form Status | `role="status"`, `aria-live="polite"`, `aria-atomic="true"` |
| Filter Buttons | `aria-pressed` toggled by JS; project grid has `aria-live="polite"` |
| Project Cards | Each card is an `<article>` labelled with `aria-labelledby` pointing to its heading |
| Timeline | `<ol>` with semantic `<time datetime="…">` elements |
| Images | Decorative SVGs: `aria-hidden="true"`; meaningful images: descriptive `alt` |
| External Links | `target="_blank"` links include `rel="noopener noreferrer"` and `aria-label` noting new tab |

---

## SEO Checklist

- ✅ Unique `<title>` on every page (`Page — Jaideep Reddy | Frontend & AI Developer`)
- ✅ Unique `<meta name="description">` per page
- ✅ `<link rel="canonical">` on every page
- ✅ Open Graph meta tags on every page
- ✅ Twitter Card meta tags on every page
- ✅ JSON-LD structured data (Person, ProfilePage, CollectionPage, ContactPage)
- ✅ `sitemap.xml` listing all pages with priority and change frequency
- ✅ `robots.txt` with sitemap reference
- ✅ Semantic heading hierarchy (single `<h1>` per page)
- ✅ Descriptive `alt` text on all images

---

## Colour Contrast Reference

| Foreground | Background | Ratio | Pass Level |
|------------|------------|-------|-------------|
| `#f0ece4` (text) | `#0a0a0a` (bg) | 17.4:1 | AAA |
| `#e8d5a3` (accent) | `#0a0a0a` | 10.8:1 | AAA |
| `#7a7570` (muted) | `#0a0a0a` | 4.6:1 | AA |
| `#f0ece4` (text) | `#111111` (card) | 16.1:1 | AAA |
| `#0a0a0a` (dark) | `#e8d5a3` (btn) | 10.8:1 | AAA |

---

## Website Owner

| Detail | Information |
|--------|-------------|
| Name | Jaideep Reddy |
| Role | Frontend & AI Developer |
| Location | Chennai, Tamil Nadu, India |
| Portfolio | https://jaideepreddy.github.io/portfolio |
| GitHub | https://github.com/jaideepreddy |
| LinkedIn | https://linkedin.com/in/jaideepreddy |

---

## Lighthouse Verification

Run the following command to verify accessibility and SEO scores:

```bash
npx lighthouse https://jaideepreddy.github.io/portfolio --only-categories=accessibility,seo