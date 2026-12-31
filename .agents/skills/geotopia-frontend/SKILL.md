---
name: geotopia-frontend
description: Frontend conventions, shared components, routes, and GeoFeedback integration for GeoTopia.
---

# GeoTopia Frontend Conventions

- Fonts: `Outfit` (headings/UI labels), `Inter` (body, min 12px), `JetBrains Mono` (numbers, formulas, IDs only).
- Icons: No emojis or Unicode glyphs. Use `src/components/Icon.tsx` (`viewBox="0 0 24 24"`, `strokeWidth="1.75"`, `currentColor`).
- Shared components: Reuse `src/components/Logo.tsx` and `src/nav/navConfig.ts`.
- Canonical links: `/lab/crystallography` and `/lab/petrology/qapf` via `<Link>`; `/pyq/` via `<a href>`.
- Feedback & bug reporting: Reuse `public/feedback.css` + `public/feedback.js` (`window.GeoFeedback.open({ ... })`). Do not duplicate modals.
