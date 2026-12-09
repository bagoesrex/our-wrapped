import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import path from 'node:path';

test('Task 1: Project config, extracted JPEG images, self-hosted fonts, and index.html', () => {
  const pkg = JSON.parse(fs.readFileSync(path.resolve('package.json'), 'utf8'));
  assert.ok(pkg.dependencies?.react, 'react dependency required');
  assert.ok(pkg.dependencies?.['react-dom'], 'react-dom dependency required');

  const images = [
    'intro-bg',
    'album-1',
    'album-2',
    'album-3',
    'album-4',
    'album-5',
  ];
  for (const name of images) {
    const jpgPath = path.resolve('public/images', `${name}.jpg`);
    assert.ok(fs.existsSync(jpgPath), `public/images/${name}.jpg must exist`);
    const jpgBuf = fs.readFileSync(jpgPath);
    assert.ok(jpgBuf.length > 1000, `public/images/${name}.jpg must not be empty`);
    assert.equal(jpgBuf[0], 0xff, `public/images/${name}.jpg must be valid JPEG (0xFF)`);
    assert.equal(jpgBuf[1], 0xd8, `public/images/${name}.jpg must be valid JPEG (0xD8)`);

    const webpPath = path.resolve('public/images', `${name}.webp`);
    assert.ok(fs.existsSync(webpPath), `public/images/${name}.webp must exist`);
    const webpBuf = fs.readFileSync(webpPath);
    assert.ok(webpBuf.length > 1000, `public/images/${name}.webp must not be empty`);
    assert.equal(webpBuf.subarray(0, 4).toString('ascii'), 'RIFF', `public/images/${name}.webp must have RIFF header`);
    assert.equal(webpBuf.subarray(8, 12).toString('ascii'), 'WEBP', `public/images/${name}.webp must have WEBP signature`);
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

test('Task 2: Domain types, wrappedData without base64, and Web Audio synth engine', async () => {
  const typesFile = fs.readFileSync(path.resolve('src/types.ts'), 'utf8');
  for (const symbol of ['PosterTheme', 'QuizAnswerKey', 'StatItem', 'QuizOption', 'HabitItem', 'AlbumMemory', 'ThemeSwatch']) {
    assert.ok(typesFile.includes(symbol), `src/types.ts must export ${symbol}`);
  }

  const dataFile = fs.readFileSync(path.resolve('src/data/wrappedData.ts'), 'utf8');
  assert.ok(!dataFile.includes('data:image/jpeg;base64'), 'wrappedData must not contain base64 images');
  assert.ok(!dataFile.includes('data:image/webp;base64'), 'wrappedData must not contain base64 webp images');

  const { INTRO_BG_IMAGE, ALBUM_MEMORIES } = await import('../src/data/wrappedData.ts');
  assert.equal(INTRO_BG_IMAGE, 'images/intro-bg.webp', 'INTRO_BG_IMAGE must use WebP');
  assert.equal(ALBUM_MEMORIES.length, 5, 'ALBUM_MEMORIES must contain 5 memories');
  for (const relImage of [INTRO_BG_IMAGE, ...ALBUM_MEMORIES.map((m) => m.image)]) {
    assert.ok(relImage.startsWith('images/'), `Referenced image "${relImage}" must live under images/`);
    const publicImgPath = path.resolve('public', relImage);
    assert.ok(fs.existsSync(publicImgPath), `public/${relImage} must exist`);
    assert.ok(fs.statSync(publicImgPath).size > 1000, `public/${relImage} must not be empty`);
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

test('Task 5: Root App, bug fixes, zero base64 in src, and lightweight production dist bundle', async () => {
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

  const { INTRO_BG_IMAGE, ALBUM_MEMORIES } = await import('../src/data/wrappedData.ts');
  const referencedImages = new Set([INTRO_BG_IMAGE, ...ALBUM_MEMORIES.map((m) => m.image)]);
  for (const relImg of referencedImages) {
    const distImg = path.join(distDir, relImg);
    assert.ok(fs.existsSync(distImg), `dist/${relImg} must exist`);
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

test('Final fix 1: prefers-reduced-motion overrides .slide.active .k-d1..k-d5 delays, .interactive-sticker, and .seg-fill', () => {
  const css = fs.readFileSync(path.resolve('src/styles/wrapped.css'), 'utf8');
  const mediaStart = css.indexOf('@media (prefers-reduced-motion: reduce)');
  assert.ok(mediaStart !== -1, 'prefers-reduced-motion media query must exist');
  const reducedBlock = css.slice(mediaStart);

  for (const selector of [
    '.slide.active .k-d1',
    '.slide.active .k-d2',
    '.slide.active .k-d3',
    '.slide.active .k-d4',
    '.slide.active .k-d5',
    '.interactive-sticker',
    '.seg-fill',
  ]) {
    assert.ok(
      reducedBlock.includes(selector),
      `prefers-reduced-motion block must explicitly include ${selector}`,
    );
  }
});

test('Final fix 2: screenshot mode ignores OS screenshot modifier keys and combos before exiting', () => {
  const appSrc = fs.readFileSync(path.resolve('src/App.tsx'), 'utf8');
  const ssBranchMatch = appSrc.match(/if\s*\(\s*screenshotMode\s*\)\s*\{([\s\S]*?)setScreenshotMode\(false\)/);
  assert.ok(ssBranchMatch, 'App must handle screenshotMode in keydown');
  const guardBeforeExit = ssBranchMatch[1];

  for (const token of ['e.metaKey', 'e.ctrlKey', 'e.altKey', 'Shift', 'PrintScreen']) {
    assert.ok(
      guardBeforeExit.includes(token),
      `screenshotMode keydown guard must ignore ${token} before exiting screenshot mode`,
    );
  }
});

test('Final fix 3: soundEffects guards throwing AudioContext and avoids scheduling on suspended/rejected AudioContext', async () => {
  const mod = await import('../src/audio/soundEffects.ts');
  const prevWindow = globalThis.window;

  try {
    // 1. Throwing AudioContext constructor must never throw out of audio helpers
    globalThis.window = {
      AudioContext: class ThrowingAudioContext {
        constructor() {
          throw new Error('SecurityError: AudioContext blocked');
        }
      },
    };
    assert.doesNotThrow(() => mod.warmupAudio());
    assert.doesNotThrow(() => mod.playIntroDropSfx(true));
    assert.doesNotThrow(() => mod.playSlideSwipeSfx(true, 1));
    assert.doesNotThrow(() => mod.playQuizPopSfx(true));

    // 2. Suspended AudioContext with rejected resume() must NOT schedule oscillators
    let oscillatorCount = 0;
    let shouldResolveResume = false;
    class MockAudioContext {
      constructor() {
        this.state = 'suspended';
        this.currentTime = 0;
        this.destination = {};
      }
      resume() {
        if (!shouldResolveResume) {
          return Promise.reject(new Error('NotAllowedError'));
        }
        this.state = 'running';
        return Promise.resolve();
      }
      createOscillator() {
        oscillatorCount += 1;
        return {
          type: 'sine',
          frequency: { setValueAtTime() {} },
          connect() {},
          start() {},
          stop() {},
        };
      }
      createGain() {
        return {
          gain: {
            setValueAtTime() {},
            exponentialRampToValueAtTime() {},
          },
          connect() {},
        };
      }
    }

    globalThis.window = { AudioContext: MockAudioContext };
    mod.playQuizPopSfx(true);
    await new Promise((r) => setTimeout(r, 10));
    assert.equal(
      oscillatorCount,
      0,
      'Must not schedule oscillators when AudioContext stays suspended / resume rejects',
    );

    // 3. Once resume() resolves to running, playQuizPopSfx schedules its 2 oscillators
    shouldResolveResume = true;
    mod.playQuizPopSfx(true);
    await new Promise((r) => setTimeout(r, 10));
    assert.equal(
      oscillatorCount,
      2,
      'Must schedule 2 oscillators once AudioContext resumes to running',
    );
  } finally {
    if (prevWindow === undefined) {
      delete globalThis.window;
    } else {
      globalThis.window = prevWindow;
    }
  }
});

test('Mobile full-bleed viewport: #viewport-lock uses 100dvh and mobile stage fills tall 20:9 screens without top/bottom gaps', async () => {
  const css = fs.readFileSync(path.resolve('src/styles/wrapped.css'), 'utf8');
  const vpMatch = css.match(/#viewport-lock\s*\{([\s\S]*?)\}/);
  assert.ok(vpMatch, '#viewport-lock CSS block must exist');
  assert.ok(vpMatch[1].includes('100dvh'), '#viewport-lock must use height: 100dvh for mobile browser bars');
  assert.ok(!vpMatch[1].includes('100vh'), '#viewport-lock must not use 100vh which pushes stage down on mobile Chrome');

  const { computeStageLayout } = await import('../src/utils/stageLayout.ts');

  // 20:9 Android phone with Chrome address bar visible (412 x 810)
  const mobileBarVisible = computeStageLayout(412, 810);
  assert.equal(mobileBarVisible.borderRadius, '0px');
  assert.ok(Math.abs(mobileBarVisible.width * mobileBarVisible.scale - 412) < 0.01);
  assert.ok(
    Math.abs(mobileBarVisible.height * mobileBarVisible.scale - 810) < 0.01,
    'Tall mobile viewport must scale stage height to fill full 810px without black bars',
  );
  assert.ok(mobileBarVisible.height > 840, 'Tall mobile stage height should expand beyond 840px');

  // Same phone after Chrome address bar hides (412 x 870)
  const mobileBarHidden = computeStageLayout(412, 870);
  assert.ok(Math.abs(mobileBarHidden.height * mobileBarHidden.scale - 870) < 0.01);

  // Shorter mobile viewport (375 x 600) keeps minimum 840px design height
  const mobileShort = computeStageLayout(375, 600);
  assert.equal(mobileShort.height, 840);
  assert.equal(mobileShort.borderRadius, '0px');
  assert.ok(Math.abs(mobileShort.height * mobileShort.scale - 600) < 0.01);

  // Desktop viewport (1440 x 900) keeps fixed 460x840 rounded card frame
  const desktop = computeStageLayout(1440, 900);
  assert.equal(desktop.width, 460);
  assert.equal(desktop.height, 840);
  assert.equal(desktop.borderRadius, '28px');

  const appSrc = fs.readFileSync(path.resolve('src/App.tsx'), 'utf8');
  assert.ok(appSrc.includes('computeStageLayout'), 'App.tsx must use computeStageLayout');
  assert.ok(appSrc.includes('stageEl.style.height'), 'App.tsx must apply computed height to #stage');
});

test('Initial paint stability: pre-paint stage scaling (useLayoutEffect), font-display block, and intro-bg preload/size', () => {
  const appSrc = fs.readFileSync(path.resolve('src/App.tsx'), 'utf8');
  assert.match(
    appSrc,
    /useLayoutEffect\s*\(\s*\(\)\s*=>\s*\{[\s\S]*?updateStageScale\s*\(/,
    'App.tsx must run updateStageScale inside useLayoutEffect so #stage scales before first paint',
  );

  const css = fs.readFileSync(path.resolve('src/styles/wrapped.css'), 'utf8');
  const fontFaceCount = (css.match(/@font-face\s*\{/g) || []).length;
  const blockCount = (css.match(/font-display:\s*block\s*;/g) || []).length;
  assert.equal(fontFaceCount, 5, 'wrapped.css must define 5 @font-face rules');
  assert.equal(blockCount, 5, 'All 5 self-hosted @font-face rules must use font-display: block');
  assert.ok(!css.includes('font-display: swap'), 'wrapped.css must not use font-display: swap for self-hosted fonts');

  const html = fs.readFileSync(path.resolve('index.html'), 'utf8');
  assert.ok(
    html.includes('rel="preload"') && html.includes('as="image"') && html.includes('/images/intro-bg.webp'),
    'index.html must preload /images/intro-bg.webp',
  );

  const slide0 = fs.readFileSync(path.resolve('src/components/slides/Slide0Intro.tsx'), 'utf8');
  assert.ok(slide0.includes('fetchPriority="high"'), 'Slide0Intro background image must set fetchPriority="high"');

  const introImgSize = fs.statSync(path.resolve('public/images/intro-bg.webp')).size;
  assert.ok(
    introImgSize < 200 * 1024,
    `public/images/intro-bg.webp should be compressed under 200 KB, got ${(introImgSize / 1024).toFixed(1)} KB`,
  );
});

test('Slide 4 Album: continuity ring and star stay clear of polaroid album stage', () => {
  const css = fs.readFileSync(path.resolve('src/styles/wrapped.css'), 'utf8');

  const ringMatch = css.match(/#stage\[data-scene="4"\]\s*\.morph-ring\s*\{([^}]+)\}/);
  assert.ok(ringMatch, 'Slide 4 .morph-ring rule must exist');
  const ringRule = ringMatch[1];

  const widthMatch = ringRule.match(/width:\s*(\d+(?:\.\d+)?)px/);
  const heightMatch = ringRule.match(/height:\s*(\d+(?:\.\d+)?)px/);
  const ringPosMatch = ringRule.match(/translate\(\s*(-?\d+(?:\.\d+)?)px,\s*(-?\d+(?:\.\d+)?)px\s*\)/);
  assert.ok(widthMatch && heightMatch && ringPosMatch, 'Slide 4 .morph-ring must define width, height, and translate(x, y)');

  const ringW = Number(widthMatch[1]);
  const ringH = Number(heightMatch[1]);
  const ringX = Number(ringPosMatch[1]);
  const ringY = Number(ringPosMatch[2]);

  // Polaroid album stage sits around y: 230..485, x: 20..440 on the 460x840 stage.
  const albumTop = 210;
  const albumBottom = 490;
  const albumLeft = 20;
  const albumRight = 440;
  const ringOverlapsAlbum =
    ringX < albumRight &&
    ringX + ringW > albumLeft &&
    ringY < albumBottom &&
    ringY + ringH > albumTop;
  assert.equal(
    ringOverlapsAlbum,
    false,
    `Slide 4 .morph-ring (${ringW}x${ringH} at ${ringX},${ringY}) must not overlap polaroid album area`,
  );

  const starMatch = css.match(/#stage\[data-scene="4"\]\s*\.morph-star\s*\{([^}]+)\}/);
  assert.ok(starMatch, 'Slide 4 .morph-star rule must exist');
  const starPosMatch = starMatch[1].match(/translate\(\s*(-?\d+(?:\.\d+)?)px,\s*(-?\d+(?:\.\d+)?)px\s*\)/);
  assert.ok(starPosMatch, 'Slide 4 .morph-star must define translate(x, y)');

  const starX = Number(starPosMatch[1]);
  const starY = Number(starPosMatch[2]);
  const starSize = 48;
  const starOverlapsAlbum =
    starX < albumRight &&
    starX + starSize > albumLeft &&
    starY < albumBottom &&
    starY + starSize > albumTop;
  assert.equal(
    starOverlapsAlbum,
    false,
    `Slide 4 .morph-star (${starX},${starY}) must not overlap polaroid album area`,
  );
});

test('Slide 5 Soundtrack: continuity ring and star stay clear of embed widget container', () => {
  const css = fs.readFileSync(path.resolve('src/styles/wrapped.css'), 'utf8');

  const ringMatch = css.match(/#stage\[data-scene="5"\]\s*\.morph-ring\s*\{([^}]+)\}/);
  assert.ok(ringMatch, 'Slide 5 .morph-ring rule must exist');
  const ringRule = ringMatch[1];

  const widthMatch = ringRule.match(/width:\s*(\d+(?:\.\d+)?)px/);
  const heightMatch = ringRule.match(/height:\s*(\d+(?:\.\d+)?)px/);
  const ringPosMatch = ringRule.match(/translate\(\s*(-?\d+(?:\.\d+)?)px,\s*(-?\d+(?:\.\d+)?)px\s*\)/);
  assert.ok(widthMatch && heightMatch && ringPosMatch, 'Slide 5 .morph-ring must define width, height, and translate(x, y)');

  const ringW = Number(widthMatch[1]);
  const ringH = Number(heightMatch[1]);
  const ringX = Number(ringPosMatch[1]);
  const ringY = Number(ringPosMatch[2]);

  // Slide 5 title + soundtrack embed card span roughly x: 32..428, y: 205..695 across desktop and tall mobile.
  const cardTop = 205;
  const cardBottom = 695;
  const cardLeft = 32;
  const cardRight = 428;
  const ringOverlapsCard =
    ringX < cardRight &&
    ringX + ringW > cardLeft &&
    ringY < cardBottom &&
    ringY + ringH > cardTop;
  assert.equal(
    ringOverlapsCard,
    false,
    `Slide 5 .morph-ring (${ringW}x${ringH} at ${ringX},${ringY}) must not overlap soundtrack widget container`,
  );

  const starMatch = css.match(/#stage\[data-scene="5"\]\s*\.morph-star\s*\{([^}]+)\}/);
  assert.ok(starMatch, 'Slide 5 .morph-star rule must exist');
  const starPosMatch = starMatch[1].match(/translate\(\s*(-?\d+(?:\.\d+)?)px,\s*(-?\d+(?:\.\d+)?)px\s*\)/);
  assert.ok(starPosMatch, 'Slide 5 .morph-star must define translate(x, y)');

  const starX = Number(starPosMatch[1]);
  const starY = Number(starPosMatch[2]);
  const starSize = 44;
  const starOverlapsCard =
    starX < cardRight &&
    starX + starSize > cardLeft &&
    starY < cardBottom &&
    starY + starSize > cardTop;
  assert.equal(
    starOverlapsCard,
    false,
    `Slide 5 .morph-star (${starX},${starY}) must not overlap soundtrack widget container`,
  );
});
