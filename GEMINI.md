# GeoTopia Workspace Rules

- Stack: Vite + React + TypeScript + Tailwind (`src/`) and static HTML/JS studios (`public/pyq/`, `public/crystallography/`, `public/petrology/qapf/`).
- Theme & tokens: Use CSS variables from `public/tokens.css` only. No hardcoded hex colors in React components. Night/Paper uses `window.GeoTheme`.
- Scope safety: Do not modify desktop nav or `public/pyq/data/` datasets unless explicitly requested.
- Verification: Run `npm run build` before finishing edits. Note `src/pages/MineralDatabase.tsx:16` has a pre-existing TS2538 error.
- Git safety: Check `git status` and never stage unrelated untracked data files.
