# Our Wrapped 2026 Modular React Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrate `docs/our-wrapped.html` into a modular Vite + React + TypeScript project using Bun, with extracted images, self-hosted fonts, and the folder architecture of `bagoesrex/polaroid-memories`.

**Architecture:** Extract the 6 base64 images into `public/images/` and self-host `.woff2` fonts in `public/fonts/`. Organize runtime code into `src/types.ts`, `src/data/wrappedData.ts`, `src/audio/soundEffects.ts`, `src/styles/wrapped.css`, `src/App.tsx`, and focused UI/slide components under `src/components/`.

**Tech Stack:** Bun 1.4+, Vite 8, React 19, TypeScript 6, ESLint 10, `node:test` + `node:assert/strict`.

**Spec:** `docs/superpowers/specs/2026-12-06-our-wrapped-modular-react-design.md`

## Global Constraints

- Package manager & runtime scripts use Bun (`bun install`, `bun run build`, `bun run lint`, `bun run test`).
- Dependencies match `polaroid-memories`: only `react` and `react-dom` in `dependencies`; Vite, React plugin, Babel React Compiler (`babel-plugin-react-compiler`), TypeScript, and ESLint in `devDependencies`.
- TypeScript config enforces `verbatimModuleSyntax`, `erasableSyntaxOnly`, `noUnusedLocals`, and `noUnusedParameters`.
- HTML `<html lang="id">` with no external `fonts.googleapis.com` links; all fonts served from `/fonts/*.woff2`.
- No `data:image/jpeg;base64` strings anywhere in `src/`.
- Production JS bundle stays lightweight (under 300 KB).
- Preserve all Indonesian copy, 8 slides (`s0`–`s7`), 9:16 stage (`460x840`), continuity layer, kinetic wipe, interactive quiz, 5-card polaroid album, Spotify iframe preview, editorial letter, 4 poster themes, screenshot mode, and Web Audio synth.

## Review Focus

- **Rapid slide navigation / replay during counter animation:** Navigating away from Slide 1 mid-count or clicking Replay must cleanly cancel pending `requestAnimationFrame` loops and reset `countersAnimated` without stale DOM mutations.
- **Audio state sync & suspended AudioContext:** `soundEnabled` starts `true` (matching `SUARA ON`) and `AudioContext` is resumed lazily inside user click/key handlers without throwing when blocked by browser autoplay policy.
- **Screenshot mode exit & keyboard navigation:** Pressing any key or clicking `#stage` while in screenshot mode exits screenshot mode without triggering Left/Right slide advance on that same keypress.
- **Polaroid album wrap-around & tracklist sync:** Clicking the fanned card stack advances `(active + 1) % 5` and updates `data-pos` (`0..4`) and active row highlight consistently.
- **Reduced motion & keyboard focus:** `@media (prefers-reduced-motion: reduce)` disables continuous/wipe animations and `:focus-visible` outlines remain visible on all interactive controls.

---

## File Structure

| File | Responsibility |
|---|---|
| `package.json`, `vite.config.ts`, `tsconfig*.json`, `eslint.config.js`, `.gitignore` | Bun + Vite + React 19 + TS + ESLint tooling |
| `public/favicon.svg` | Site icon |
| `public/images/intro-bg.jpg`, `album-1.jpg`..`album-5.jpg` | 6 JPEGs extracted from `docs/our-wrapped.html` |
| `public/fonts/*.woff2` | Self-hosted `Plus Jakarta Sans`, `Instrument Serif` (normal + italic), `JetBrains Mono`, `Caveat` |
| `index.html` | Root HTML (`lang="id"`, font preloads, `#root`) |
| `src/types.ts` | Shared TypeScript interfaces (`StatItem`, `QuizOption`, `HabitItem`, `AlbumMemory`, `PosterTheme`, `SlideMeta`) |
| `src/data/wrappedData.ts` | All static copy, stats, quiz options/verdicts, top 5 habits, 5 album photos, Spotify track URL, letter lines, poster data, wipe colors |
| `src/audio/soundEffects.ts` | Web Audio API synth (`warmupAudio`, `introDrop`, `slideSwipe`, `quizPop`, `revealFanfare`) |
| `src/styles/wrapped.css` | `@font-face` declarations and full stage/slide/continuity/poster/reduced-motion CSS |
| `src/index.css` | Imports `./styles/wrapped.css` |
| `src/main.tsx` | React 19 `StrictMode` mount |
| `src/components/ContinuityLayer.tsx` | `.continuity-layer` (`morph-ring`, `morph-star`) + `.transition-wipe` |
| `src/components/StoryChrome.tsx` | `.story-chrome` (8 `.seg-track`, brand pill, sound toggle button) |
| `src/components/StoryNav.tsx` | `.story-nav` (`prevBtn`, `slideIndicator`, `nextBtn`) + `.ss-toast` |
| `src/components/slides/Slide0Intro.tsx` | Slide 0 opening hero, dual marquees, interactive spinning vinyl sticker, CTA |
| `src/components/slides/Slide1Stats.tsx` | Slide 1 animated 4-card stat grid + marquee |
| `src/components/slides/Slide2Quiz.tsx` | Slide 2 interactive 3-option quiz + verdict box |
| `src/components/slides/Slide3Habits.tsx` | Slide 3 top-5 habits list + slanted marquee |
| `src/components/slides/Slide4Album.tsx` | Slide 4 fanned 5-card polaroid stack + numbered tracklist |
| `src/components/slides/Slide5Soundtrack.tsx` | Slide 5 Spotify embed preview card + quote |
| `src/components/slides/Slide6Letter.tsx` | Slide 6 stationery letter + wax seal |
| `src/components/slides/Slide7Poster.tsx` | Slide 7 themeable wrapped poster, swatch picker, screenshot & replay actions |
| `src/App.tsx` | Viewport scaler (`460x840`), pointer parallax (`--mx`, `--my`), slide navigation, wipe trigger, screenshot mode, keyboard bindings |
| `test/sanity.test.mjs` | Automated integrity, asset, CSS, bundle size, and bug-fix verification tests |

---

### Task 1: Project Scaffolding, Asset Extraction, and Self-Hosted Fonts

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `eslint.config.js`, `.gitignore`
- Create: `public/favicon.svg`
- Create: `public/images/intro-bg.jpg`, `public/images/album-1.jpg`, `public/images/album-2.jpg`, `public/images/album-3.jpg`, `public/images/album-4.jpg`, `public/images/album-5.jpg`
- Create: `public/fonts/caveat-latin.woff2`, `public/fonts/instrument-serif-latin.woff2`, `public/fonts/instrument-serif-italic-latin.woff2`, `public/fonts/jetbrains-mono-latin.woff2`, `public/fonts/plus-jakarta-sans-latin.woff2`
- Create: `index.html`, `src/index.css`, `src/main.tsx`

**Interfaces:**
- Produces: `/images/intro-bg.jpg`, `/images/album-1.jpg`..`/images/album-5.jpg`, `/fonts/*.woff2`, Bun scripts (`dev`, `build`, `lint`, `preview`, `test`).

- [ ] **Step 1: Initialize config files matching `polaroid-memories`**
  Create `package.json` (name `"our-wrapped"`, scripts `dev: "vite"`, `build: "tsc -b && vite build"`, `lint: "eslint ."`, `preview: "vite preview"`, `test: "node --test test/sanity.test.mjs"`, matching React 19 / Vite 8 / TS 6 / ESLint 10 deps), `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `eslint.config.js`, `.gitignore`, and `public/favicon.svg`.

- [ ] **Step 2: Install dependencies with Bun**
  Run: `bun install`
  Expected: `bun.lock` created and `node_modules/` installed without peer dependency errors.

- [ ] **Step 3: Extract the 6 base64 JPEG images from `docs/our-wrapped.html`**
  Run a short Bun/Node one-liner to parse all `data:image/jpeg;base64,...` matches in `docs/our-wrapped.html` in order and write them as binary `.jpg` files to `public/images/intro-bg.jpg` (match 0) and `public/images/album-1.jpg` through `album-5.jpg` (matches 1–5).
  Verify: 6 non-empty `.jpg` files exist in `public/images/` and start with JPEG magic bytes (`FF D8 FF`).

- [ ] **Step 4: Download self-hosted `.woff2` fonts to `public/fonts/`**
  Fetch the Google Fonts CSS with a modern User-Agent (`Mozilla/5.0 ... Chrome/130`) for `Caveat:wght@600;700`, `Instrument+Serif:ital@0;1`, `JetBrains+Mono:wght@500;700`, and `Plus+Jakarta+Sans:wght@500;600;700;800`, and save the latin `.woff2` files into `public/fonts/`:
  - `caveat-latin.woff2`
  - `instrument-serif-latin.woff2`
  - `instrument-serif-italic-latin.woff2`
  - `jetbrains-mono-latin.woff2`
  - `plus-jakarta-sans-latin.woff2`
  Verify: All 5 `.woff2` files exist in `public/fonts/` and are > 5 KB each.

- [ ] **Step 5: Create `index.html`, `src/index.css`, and `src/main.tsx`**
  - `index.html`: `<html lang="id">`, title `Our Wrapped 2026 — Giftkuy`, `<meta name="theme-color" content="#09090b" />`, `<link rel="preload" as="font" type="font/woff2" href="/fonts/..." crossorigin />` for the 5 font files, no `fonts.googleapis.com` links.
  - `src/index.css`: `@import "./styles/wrapped.css";`
  - `src/main.tsx`: mounts `<StrictMode><App /></StrictMode>`.

---

### Task 2: Domain Types, Static Wrapped Data, and Synth Audio Engine

**Files:**
- Create: `src/types.ts`
- Create: `src/data/wrappedData.ts`
- Create: `src/audio/soundEffects.ts`

**Interfaces:**
- Produces in `src/types.ts`:
  - `export type PosterTheme = 'theme-lime' | 'theme-coral' | 'theme-cobalt' | 'theme-cream'`
  - `export type QuizAnswerKey = 'A' | 'B' | 'C'`
  - `export interface StatItem { id: string; count: number; label: string; accent?: 'lime' | 'coral' }`
  - `export interface QuizOption { key: QuizAnswerKey; text: string; verdict: string }`
  - `export interface HabitItem { rank: string; title: string; sub: string; iconKey: 'noodle' | 'moon' | 'camera' | 'chat' | 'play' }`
  - `export interface AlbumMemory { id: number; image: string; shortCaption: string; trackTitle: string; month: string }`
  - `export interface ThemeSwatch { id: PosterTheme; color: string; label: string }`
- Produces in `src/data/wrappedData.ts`:
  - `TOTAL_SLIDES = 8`
  - `WIPE_COLORS: readonly string[]` (8 hex colors per scene)
  - `STATS_ITEMS: readonly StatItem[]`
  - `QUIZ_OPTIONS: readonly QuizOption[]`
  - `TOP_HABITS: readonly HabitItem[]`
  - `ALBUM_MEMORIES: readonly AlbumMemory[]` (referencing `images/album-1.jpg`..`images/album-5.jpg`)
  - `SPOTIFY_EMBED_URL: string`
  - `THEME_SWATCHES: readonly ThemeSwatch[]`
- Produces in `src/audio/soundEffects.ts`:
  - `export function warmupAudio(): void`
  - `export function playIntroDropSfx(enabled: boolean): void`
  - `export function playSlideSwipeSfx(enabled: boolean, slideIdx: number): void`
  - `export function playQuizPopSfx(enabled: boolean): void`

- [ ] **Step 1: Create `src/types.ts`**
  Define strict, erasable TypeScript interfaces/unions for all slide data and UI states.

- [ ] **Step 2: Create `src/data/wrappedData.ts`**
  Populate exact copy from `docs/our-wrapped.html` without any base64 strings; use `images/album-1.jpg`..`images/album-5.jpg` and `images/intro-bg.jpg` (`INTRO_BG_IMAGE`).

- [ ] **Step 3: Create `src/audio/soundEffects.ts`**
  Port the Web Audio oscillator synth from `docs/our-wrapped.html` (`introDrop`, `slideSwipe`, `quizPop`, `warmupAudio`) with safe `AudioContext` lazy init and `suspended` resume handling.

---

### Task 3: Stylesheet (`src/styles/wrapped.css`) with Self-Hosted Fonts & Accessibility

**Files:**
- Create: `src/styles/wrapped.css`

**Interfaces:**
- Consumes: `/fonts/*.woff2`
- Produces: Complete layout, continuity layer, kinetic wipe, marquee, slide `s0`–`s7`, poster theme, navigation, focus-visible, and `prefers-reduced-motion` styles.

- [ ] **Step 1: Add `@font-face` declarations at top of `src/styles/wrapped.css`**
  Declare `Caveat` (600–700), `Instrument Serif` (normal 400 + italic 400), `JetBrains Mono` (500–700), and `Plus Jakarta Sans` (500–800) pointing to `/fonts/*.woff2` with `font-display: swap`.

- [ ] **Step 2: Port CSS rules from `docs/our-wrapped.html` (excluding dead `.spotify-dock*`)**
  Preserve all CSS variables, `#viewport-lock`, `#stage`, `.continuity-layer`, `.transition-wipe`, `.marquee-band`, `.story-chrome`, `.slides-wrap`, `.slide` (`s0`–`s7`), `.wrapped-poster` themes, `.story-nav`, and `.ss-toast`.

- [ ] **Step 3: Add `:focus-visible` and `@media (prefers-reduced-motion: reduce)` rules**
  Ensure keyboard focus rings are visible on buttons and reduced motion disables continuous marquee/heartbeat/wipe animations cleanly.

---

### Task 4: Chrome, Continuity, and 8 Slide Components

**Files:**
- Create: `src/components/ContinuityLayer.tsx`
- Create: `src/components/StoryChrome.tsx`
- Create: `src/components/StoryNav.tsx`
- Create: `src/components/slides/Slide0Intro.tsx`
- Create: `src/components/slides/Slide1Stats.tsx`
- Create: `src/components/slides/Slide2Quiz.tsx`
- Create: `src/components/slides/Slide3Habits.tsx`
- Create: `src/components/slides/Slide4Album.tsx`
- Create: `src/components/slides/Slide5Soundtrack.tsx`
- Create: `src/components/slides/Slide6Letter.tsx`
- Create: `src/components/slides/Slide7Poster.tsx`

**Interfaces:**
- `ContinuityLayer({ wipeKey, wipeDir, wipeColor }: { wipeKey: number; wipeDir: 1 | -1; wipeColor: string })`
- `StoryChrome({ currentSlide, totalSlides, soundEnabled, hiddenUi, onToggleSound }: ...)`
- `StoryNav({ currentSlide, totalSlides, hiddenUi, onPrev, onNext }: ...)`
- `Slide0Intro({ isActive, isExitLeft, onStart, onVinylClick }: ...)`
- `Slide1Stats({ isActive, isExitLeft, animateTrigger }: ...)` — animates `data-count` numbers smoothly via `requestAnimationFrame` with cleanup on unmount/reset; resets to `0` when `animateTrigger === 0` (replay).
- `Slide2Quiz({ isActive, isExitLeft, selectedAnswer, onSelectAnswer }: ...)`
- `Slide3Habits({ isActive, isExitLeft }: ...)`
- `Slide4Album({ isActive, isExitLeft, activePhotoIdx, onCyclePhoto, onSelectPhoto }: ...)`
- `Slide5Soundtrack({ isActive, isExitLeft }: ...)`
- `Slide6Letter({ isActive, isExitLeft }: ...)`
- `Slide7Poster({ isActive, isExitLeft, activeTheme, screenshotMode, onSelectTheme, onEnterScreenshotMode, onReplay }: ...)`

- [ ] **Step 1: Implement `ContinuityLayer.tsx`, `StoryChrome.tsx`, and `StoryNav.tsx`**
  Ensure `ContinuityLayer` replays the CSS `.transition-wipe` animation cleanly whenever `wipeKey` increments (keyed element or `play-next`/`play-prev` class).

- [ ] **Step 2: Implement `Slide0Intro.tsx` through `Slide3Habits.tsx`**
  Include `Slide0Intro` vinyl rotation state, `Slide1Stats` `requestAnimationFrame` count-up effect with cancellation cleanup, `Slide2Quiz` controlled answer selection & verdict display, and `Slide3Habits` icon switch.

- [ ] **Step 3: Implement `Slide4Album.tsx` through `Slide7Poster.tsx`**
  Include `Slide4Album` fanned card `data-pos` calculation (`(idx - activePhotoIdx + total) % total`), `Slide5Soundtrack` Spotify embed iframe, `Slide6Letter` stationery card + wax seal, and `Slide7Poster` theme swatches + screenshot/replay buttons (`e.stopPropagation()` on screenshot button so `#stage` click handler doesn't immediately close screenshot mode).

---

### Task 5: Root `App.tsx`, Sanity Tests, and Full Verification

**Files:**
- Create: `src/App.tsx`
- Create: `test/sanity.test.mjs`

**Interfaces:**
- `App` owns `currentSlide`, `soundEnabled` (default `true`), `selectedQuizAnswer`, `albumActiveIdx`, `posterTheme` (`'theme-lime'`), `screenshotMode`, `statsRunId`, `wipeState`, stage scaling (`460x840` on `resize` / `orientationchange` / `visualViewport`), pointer parallax (`--mx`, `--my`), and `keydown` navigation (`ArrowLeft`/`ArrowRight` and screenshot-mode escape).

- [ ] **Step 1: Implement `src/App.tsx`**
  Wire state, handlers (`handleStart`, `handlePrev`, `handleNext`, `handleToggleSound`, `handleReplay`, `handleEnterScreenshotMode`), and render all components inside `#viewport-lock > main#stage[data-scene={currentSlide}]`. Note: omit the undefined `stopSoundtrack()` bug from the original HTML.

- [ ] **Step 2: Create `test/sanity.test.mjs`**
  Test suite covering:
  1. `src/data/wrappedData.ts` references `/images/` or `images/` and contains zero `data:image/jpeg;base64`.
  2. All 6 extracted JPEG files exist in `public/images/` and `dist/images/`.
  3. All 5 self-hosted `.woff2` files exist in `public/fonts/` and `dist/fonts/`, are preloaded in `index.html`, referenced in `src/styles/wrapped.css`, and `index.html` has no `fonts.googleapis.com` CDN dependency.
  4. `src/styles/wrapped.css` includes `@media (prefers-reduced-motion: reduce)` and `:focus-visible`.
  5. `src/App.tsx` initializes `soundEnabled` to `true` and no source file calls undefined `stopSoundtrack`.
  6. Production build (`dist/index.html` and `dist/assets/*.js` < 300 KB, `*.css`) exists and is clean.

- [ ] **Step 3: Run build, lint, and tests**
  - Run: `bun run build` -> Expected: TypeScript check (`tsc -b`) and Vite production bundle succeed with 0 errors.
  - Run: `bun run lint` -> Expected: ESLint exits 0 with 0 warnings/errors.
  - Run: `bun run test` -> Expected: All tests in `test/sanity.test.mjs` pass.

- [ ] **Step 4: Runtime smoke check in headless browser / dev preview (if Playwright/browser available, or `vite preview` + curl check)**
  Verify `dist/` serves cleanly and assets load with HTTP 200.
