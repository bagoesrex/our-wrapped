# Our Wrapped 2026 — Modular React Migration Design

**Date:** 2026-12-06
**Source:** `docs/our-wrapped.html`
**Reference Structure:** `https://github.com/bagoesrex/polaroid-memories`

## Intent
Convert the single-file interactive story `docs/our-wrapped.html` ("Our Wrapped 2026 — Giftkuy") into a modular Vite + React + TypeScript project managed with Bun, mirroring the clean architecture and quality standards of `bagoesrex/polaroid-memories`.

## Goals
- Preserve the 9:16 fixed-layout scaler (`460x840`), pointer parallax (`--mx`, `--my`), continuity layer (`morph-ring`, `morph-star`), kinetic color wipe transitions, 8-slide story flow, quiz, 5-photo polaroid album, Spotify embed, editorial letter, themeable wrapped poster, screenshot mode, Web Audio synth SFX, and keyboard navigation.
- Extract the 6 inline base64 JPEG images out of HTML into `public/images/` so no base64 payloads ship in JS/CSS bundles.
- Self-host all font families (`Plus Jakarta Sans`, `Instrument Serif` normal & italic, `JetBrains Mono`, `Caveat`) as `.woff2` files in `public/fonts/` with `<link rel="preload">` in `index.html` and `@font-face` in `src/styles/wrapped.css` (zero Google Fonts CDN dependency).
- Fix known bugs from the HTML prototype: remove the undefined `stopSoundtrack()` call on replay and synchronize initial `soundEnabled` state (`true`) with the `SUARA ON` button label.

## Non-Goals
- Do not add features absent from `docs/our-wrapped.html` (e.g., no `EditorModal` or `BrandFooter` demo tooling).
- Do not re-skin or alter the copy, layout proportions, or slide sequence.

## Approaches Considered
1. **Direct modular migration + asset extraction (Chosen):** Extract images and self-host fonts into `public/`, convert CSS into `src/styles/wrapped.css`, convert synth audio into `src/audio/soundEffects.ts`, extract static slide content into `src/data/wrappedData.ts`, and split UI into focused components matching `polaroid-memories`.
2. **HTML wrapper via `dangerouslySetInnerHTML`:** Fast but retains 6 MB inline base64 bloat, prevents React state control, and violates modular architecture. Rejected.

## Target File Layout
- `package.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `eslint.config.js`, `.gitignore`
- `index.html`
- `public/favicon.svg`, `public/fonts/*.woff2`, `public/images/*.jpg`
- `src/main.tsx`, `src/index.css`, `src/types.ts`, `src/App.tsx`
- `src/audio/soundEffects.ts`
- `src/data/wrappedData.ts`
- `src/styles/wrapped.css`
- `src/components/ContinuityLayer.tsx`, `src/components/StoryChrome.tsx`, `src/components/StoryNav.tsx`
- `src/components/slides/Slide0Intro.tsx` .. `src/components/slides/Slide7Poster.tsx`
- `test/sanity.test.mjs`
