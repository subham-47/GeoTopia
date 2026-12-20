GeoTopia Petrology Lab — Complete Native Upgrade
=================================================

How to apply:
1. Extract this ZIP directly into D:\Website\GeoTopia (choose "Replace files" when prompted for src\pages\PetrologyLab.tsx).
2. Run in PowerShell inside D:\Website\GeoTopia:
   npm.cmd run build
   git add src/pages/PetrologyLab.tsx src/modules/petrology/
   git commit -m "Upgrade QAPF to native React/TS studio with Luminous Dark theme, enlarged labels, M' gate & strict batch validation"
   git push

What's upgraded:
- Native React + TypeScript architecture (eliminates iframe & Tailwind CDN).
- Luminous Dark HUD (#090812 / #151322 / #48E2EF / #A17AFF) + Warm Paper (#F6F4EF) toggle.
- Tightened SVG viewBox with enlarged, high-contrast rock names & clean leader-line callouts.
- Authoritative IUGS math engine with M' >= 90% hard ultramafic gate & Q-F mutual exclusion.
- Structured 27-field Inspector with mineralogy, P/(A+P) bounds, and Indian geological examples.
- Strict CSV/TSV batch parser with row-level error reporting and zero XSS risk.
- Clean SVG & 3x high-res PNG export with proper object-URL cleanup.
