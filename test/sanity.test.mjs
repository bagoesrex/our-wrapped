import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import path from 'node:path';

test('Task 1: Project config, extracted JPEG images, self-hosted fonts, and index.html', () => {
  const pkg = JSON.parse(fs.readFileSync(path.resolve('package.json'), 'utf8'));
  assert.ok(pkg.dependencies?.react, 'react dependency required');
  assert.ok(pkg.dependencies?.['react-dom'], 'react-dom dependency required');

  const images = [
    'intro-bg.jpg',
    'album-1.jpg',
    'album-2.jpg',
    'album-3.jpg',
    'album-4.jpg',
    'album-5.jpg',
  ];
  for (const img of images) {
    const filePath = path.resolve('public/images', img);
    assert.ok(fs.existsSync(filePath), `public/images/${img} must exist`);
    const buf = fs.readFileSync(filePath);
    assert.ok(buf.length > 1000, `public/images/${img} must not be empty`);
    assert.equal(buf[0], 0xff, `public/images/${img} must be valid JPEG (0xFF)`);
    assert.equal(buf[1], 0xd8, `public/images/${img} must be valid JPEG (0xD8)`);
  }

  const fonts = [
    'caveat-latin.woff2',
    'instrument-serif-latin.woff2',
    'instrument-serif-italic-latin.woff2',
    'jetbrains-mono-latin.woff2',
    'plus-jakarta-sans-latin.woff2',
  ];
  const html = fs.readFileSync(path.resolve('index.html'), 'utf8');
  assert.ok(html.includes('<html lang="id">'), 'index.html must use lang="id"');
  assert.ok(!html.includes('fonts.googleapis.com'), 'index.html must not use Google Fonts CDN');

  for (const fontFile of fonts) {
    const fontPath = path.resolve('public/fonts', fontFile);
    assert.ok(fs.existsSync(fontPath), `public/fonts/${fontFile} must exist`);
    assert.ok(fs.statSync(fontPath).size > 5000, `public/fonts/${fontFile} must be > 5KB`);
    assert.ok(
      html.includes('rel="preload"') && html.includes(`/fonts/${fontFile}`),
      `index.html must preload /fonts/${fontFile}`,
    );
  }
});

test('Task 2: Domain types, wrappedData without base64, and Web Audio synth engine', () => {
  const typesFile = fs.readFileSync(path.resolve('src/types.ts'), 'utf8');
  for (const symbol of ['PosterTheme', 'QuizAnswerKey', 'StatItem', 'QuizOption', 'HabitItem', 'AlbumMemory', 'ThemeSwatch']) {
    assert.ok(typesFile.includes(symbol), `src/types.ts must export ${symbol}`);
  }

  const dataFile = fs.readFileSync(path.resolve('src/data/wrappedData.ts'), 'utf8');
  assert.ok(!dataFile.includes('data:image/jpeg;base64'), 'wrappedData must not contain base64 images');
  assert.ok(dataFile.includes('images/intro-bg.jpg'), 'wrappedData must reference images/intro-bg.jpg');
  for (let i = 1; i <= 5; i++) {
    assert.ok(dataFile.includes(`images/album-${i}.jpg`), `wrappedData must reference images/album-${i}.jpg`);
  }
  for (const symbol of ['TOTAL_SLIDES', 'WIPE_COLORS', 'STATS_ITEMS', 'QUIZ_OPTIONS', 'TOP_HABITS', 'ALBUM_MEMORIES', 'SPOTIFY_EMBED_URL', 'THEME_SWATCHES']) {
    assert.ok(dataFile.includes(symbol), `wrappedData must export ${symbol}`);
  }

  const audioFile = fs.readFileSync(path.resolve('src/audio/soundEffects.ts'), 'utf8');
  for (const fn of ['warmupAudio', 'playIntroDropSfx', 'playSlideSwipeSfx', 'playQuizPopSfx']) {
    assert.ok(audioFile.includes(`export function ${fn}`), `soundEffects.ts must export ${fn}`);
  }
  assert.ok(audioFile.includes('AudioContext'), 'soundEffects.ts must use Web Audio API');
});

test('Task 3: Stylesheet uses self-hosted @font-face, accessibility rules, and prunes dead CSS', () => {
  const css = fs.readFileSync(path.resolve('src/styles/wrapped.css'), 'utf8');
  for (const fontFile of [
    'caveat-latin.woff2',
    'instrument-serif-latin.woff2',
    'instrument-serif-italic-latin.woff2',
    'jetbrains-mono-latin.woff2',
    'plus-jakarta-sans-latin.woff2',
  ]) {
    assert.ok(css.includes(`/fonts/${fontFile}`), `wrapped.css must reference /fonts/${fontFile}`);
  }
  assert.ok(css.includes('touch-action: manipulation;'), 'touch-action: manipulation must be applied');
  assert.ok(css.includes(':focus-visible'), 'wrapped.css must define :focus-visible styles');
  assert.ok(css.includes('@media (prefers-reduced-motion: reduce)'), 'wrapped.css must honor prefers-reduced-motion');
  assert.ok(!css.includes('.spotify-dock'), 'unused .spotify-dock CSS should be omitted');
});

test('Task 4: Chrome, continuity, and 8 modular slide components exist with safe patterns', () => {
  const expectedComponents = [
    'src/components/ContinuityLayer.tsx',
    'src/components/StoryChrome.tsx',
    'src/components/StoryNav.tsx',
    'src/components/slides/Slide0Intro.tsx',
    'src/components/slides/Slide1Stats.tsx',
    'src/components/slides/Slide2Quiz.tsx',
    'src/components/slides/Slide3Habits.tsx',
    'src/components/slides/Slide4Album.tsx',
    'src/components/slides/Slide5Soundtrack.tsx',
    'src/components/slides/Slide6Letter.tsx',
    'src/components/slides/Slide7Poster.tsx',
  ];
  for (const rel of expectedComponents) {
    assert.ok(fs.existsSync(path.resolve(rel)), `${rel} must exist`);
  }

  const slide1 = fs.readFileSync(path.resolve('src/components/slides/Slide1Stats.tsx'), 'utf8');
  assert.ok(slide1.includes('cancelAnimationFrame'), 'Slide1Stats must cancel animation frames on cleanup');
  assert.ok(slide1.includes("toLocaleString('id-ID')"), 'Slide1Stats must format >=1000 with id-ID locale');

  const slide4 = fs.readFileSync(path.resolve('src/components/slides/Slide4Album.tsx'), 'utf8');
  assert.ok(slide4.includes('data-pos'), 'Slide4Album must compute data-pos for fanned cards');

  const slide7 = fs.readFileSync(path.resolve('src/components/slides/Slide7Poster.tsx'), 'utf8');
  assert.ok(slide7.includes('stopPropagation'), 'Slide7Poster screenshot button must call e.stopPropagation()');
});

function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

test('Task 5: Root App, bug fixes, zero base64 in src, and lightweight production dist bundle', () => {
  const appPath = path.resolve('src/App.tsx');
  assert.ok(fs.existsSync(appPath), 'src/App.tsx must exist');

  const appSrc = fs.readFileSync(appPath, 'utf8');
  assert.match(
    appSrc,
    /const\s*\[\s*soundEnabled\s*,\s*setSoundEnabled\s*\]\s*=\s*useState(?:<boolean>)?\(\s*true\s*\)/,
    'src/App.tsx must initialize soundEnabled to true',
  );
  assert.ok(appSrc.includes('460') && appSrc.includes('840'), 'App must scale 460x840 stage');
  assert.ok(appSrc.includes('--mx') && appSrc.includes('--my'), 'App must drive --mx and --my parallax');
  assert.ok(appSrc.includes('ArrowRight') && appSrc.includes('ArrowLeft'), 'App must support keyboard ArrowLeft/ArrowRight navigation');

  for (const file of walkFiles(path.resolve('src'))) {
    const content = fs.readFileSync(file, 'utf8');
    assert.ok(!content.includes('stopSoundtrack'), `${file} must not call undefined stopSoundtrack`);
    assert.ok(!content.includes('data:image/jpeg;base64'), `${file} must not embed base64 JPEG data`);
  }

  const distDir = path.resolve('dist');
  assert.ok(fs.existsSync(path.join(distDir, 'index.html')), 'dist/index.html must exist');

  const distHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  assert.ok(!distHtml.includes('fonts.googleapis.com'), 'dist/index.html must not reference Google Fonts CDN');

  for (const img of [
    'intro-bg.jpg',
    'album-1.jpg',
    'album-2.jpg',
    'album-3.jpg',
    'album-4.jpg',
    'album-5.jpg',
  ]) {
    const distImg = path.join(distDir, 'images', img);
    assert.ok(fs.existsSync(distImg), `dist/images/${img} must exist`);
  }

  for (const fontFile of [
    'caveat-latin.woff2',
    'instrument-serif-latin.woff2',
    'instrument-serif-italic-latin.woff2',
    'jetbrains-mono-latin.woff2',
    'plus-jakarta-sans-latin.woff2',
  ]) {
    const distFont = path.join(distDir, 'fonts', fontFile);
    assert.ok(fs.existsSync(distFont), `dist/fonts/${fontFile} must exist`);
  }

  const assetsDir = path.join(distDir, 'assets');
  assert.ok(fs.existsSync(assetsDir), 'dist/assets directory must exist');
  const assetFiles = fs.readdirSync(assetsDir);
  const jsFiles = assetFiles.filter((f) => f.endsWith('.js'));
  const cssFiles = assetFiles.filter((f) => f.endsWith('.css'));
  assert.ok(jsFiles.length > 0, 'dist/assets must contain at least one JS bundle');
  assert.ok(cssFiles.length > 0, 'dist/assets must contain at least one CSS bundle');

  const totalJsBytes = jsFiles.reduce(
    (sum, f) => sum + fs.statSync(path.join(assetsDir, f)).size,
    0,
  );
  assert.ok(
    totalJsBytes < 300 * 1024,
    `Production JS bundle must be < 300 KB, got ${(totalJsBytes / 1024).toFixed(1)} KB`,
  );

  for (const f of [...jsFiles, ...cssFiles]) {
    const content = fs.readFileSync(path.join(assetsDir, f), 'utf8');
    assert.ok(!content.includes('data:image/jpeg;base64'), `dist/assets/${f} must not contain base64 JPEG data`);
  }
});
