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
