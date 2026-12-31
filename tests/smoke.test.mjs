import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

const indexHtml = read('index.html');
const stylesCss = read('styles.css');
const i18nSource = read('i18n.js');
const appSource = read('app.js');

// Evaluate i18n.js in an isolated sandbox to inspect window.I18N
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(i18nSource, sandbox, { filename: 'i18n.js' });
const I18N = sandbox.window.I18N;

test('required project files and images exist', () => {
  const required = [
    'index.html',
    'styles.css',
    'i18n.js',
    'app.js',
    'motion.js',
    'AGENTS.md',
    'README.md',
    'README.ru.md',
    'LICENSE',
    'assets/hero-rig.jpg',
    'assets/macro-patch.jpg',
    'assets/club-stage.jpg',
    'assets/og-preview.jpg',
  ];
  for (const rel of required) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `Missing required file: ${rel}`);
  }
});

test('all local asset references in index.html exist', () => {
  const matches = [...indexHtml.matchAll(/\b(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
  for (const ref of matches) {
    if (
      ref.startsWith('http://') ||
      ref.startsWith('https://') ||
      ref.startsWith('#') ||
      ref.startsWith('mailto:') ||
      ref.startsWith('data:')
    ) {
      continue;
    }
    const cleanRef = ref.split('?')[0].split('#')[0];
    assert.ok(fs.existsSync(path.join(ROOT, cleanRef)), `Broken local reference: ${ref}`);
  }
});

test('I18N ru and en dictionaries have identical key structure', () => {
  assert.ok(I18N?.ru && I18N?.en, 'I18N must define both ru and en');
  for (const section of ['text', 'html', 'attrs']) {
    const ruKeys = Object.keys(I18N.ru[section]).sort();
    const enKeys = Object.keys(I18N.en[section]).sort();
    assert.deepEqual(enKeys, ruKeys, `Key mismatch in I18N.${section}`);
  }

  const ruGear = Object.keys(I18N.ru.gear).sort();
  const enGear = Object.keys(I18N.en.gear).sort();
  assert.deepEqual(enGear, ruGear, 'Key mismatch in I18N.gear');

  for (const id of ruGear) {
    const ruFields = Object.keys(I18N.ru.gear[id]).sort();
    const enFields = Object.keys(I18N.en.gear[id]).sort();
    assert.deepEqual(enFields, ruFields, `Field mismatch in gear.${id}`);
  }
});

test('every data-i18n and data-i18n-html key exists in ru and en', () => {
  const textKeys = [...indexHtml.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]);
  const htmlKeys = [...indexHtml.matchAll(/data-i18n-html="([^"]+)"/g)].map((m) => m[1]);

  assert.ok(textKeys.length > 0, 'Expected data-i18n attributes in index.html');
  assert.ok(htmlKeys.length > 0, 'Expected data-i18n-html attributes in index.html');

  for (const key of textKeys) {
    assert.ok(key in I18N.ru.text, `Missing ru.text.${key}`);
    assert.ok(key in I18N.en.text, `Missing en.text.${key}`);
  }
  for (const key of htmlKeys) {
    assert.ok(key in I18N.ru.html, `Missing ru.html.${key}`);
    assert.ok(key in I18N.en.html, `Missing en.html.${key}`);
  }
});

test('all GEAR_BASE ids in app.js exist in I18N gear dictionaries', () => {
  const match = appSource.match(/const GEAR_BASE = \[([\s\S]*?)\n\];/);
  assert.ok(match, 'Could not locate GEAR_BASE in app.js');
  const ids = [...match[1].matchAll(/\bid:\s*'([^']+)'/g)].map((m) => m[1]);
  assert.equal(ids.length, 7, `Expected 7 core gear items, got ${ids.length}`);
  for (const id of ids) {
    assert.ok(id in I18N.ru.gear, `Missing I18N.ru.gear.${id}`);
    assert.ok(id in I18N.en.gear, `Missing I18N.en.gear.${id}`);
  }
});

test('no legacy Behringer 404 URL formats remain', () => {
  const legacyRegex =
    /https:\/\/www\.behringer\.com\/(?:product\.html\?modelCode=|product\?modelCode=|brand\/behringer\/p\/)/;
  for (const [name, content] of [
    ['index.html', indexHtml],
    ['i18n.js', i18nSource],
    ['app.js', appSource],
  ]) {
    assert.doesNotMatch(content, legacyRegex, `Legacy Behringer URL found in ${name}`);
  }
});

test('all Behringer product URLs use /en/products/ format', () => {
  const urls = new Set();
  for (const content of [indexHtml, i18nSource, appSource]) {
    for (const m of content.matchAll(/https:\/\/www\.behringer\.com[^\s"'<>)]+/g)) {
      urls.add(m[0]);
    }
  }
  assert.ok(urls.size >= 20, `Expected at least 20 official Behringer URLs, got ${urls.size}`);
  for (const url of urls) {
    assert.match(
      url,
      /^https:\/\/www\.behringer\.com\/en\/products\/[0-9]{4}-[A-Z0-9]{3}$/,
      `Unexpected Behringer URL format: ${url}`
    );
  }
});

test('four setup configs exist with matching tabs and panels', () => {
  const expected = ['home', 'backpack', 'club', 'fest'];
  for (const id of expected) {
    assert.match(indexHtml, new RegExp(`id="tab-cfg-${id}"`), `Missing tab-cfg-${id}`);
    assert.match(indexHtml, new RegExp(`id="panel-cfg-${id}"`), `Missing panel-cfg-${id}`);
  }
});

test('accessibility and mobile overflow safeguards remain intact', () => {
  const dialogTag = indexHtml.match(/<dialog id="gearDialog"[^>]*>/);
  assert.ok(dialogTag, 'Missing <dialog id="gearDialog">');
  assert.match(dialogTag[0], /closedby="any"/, 'Dialog must keep closedby="any"');
  assert.doesNotMatch(dialogTag[0], /role="dialog"|aria-modal/, 'Native modal must not duplicate role/aria-modal');

  assert.match(stylesCss, /grid-template-columns:\s*minmax\(0,\s*1fr\)/, 'Missing .tabpanels-stack minmax(0, 1fr) guard');
  assert.match(stylesCss, /prefers-reduced-motion:\s*no-preference/, 'Missing reduced-motion guard');
  assert.match(stylesCss, /overscroll-behavior:\s*contain/, 'Missing modal scroll containment');
});

test('Open Graph and Twitter Card preview tags are configured', () => {
  assert.match(indexHtml, /property="og:image"\s+content="https:\/\/alevoldon\.github\.io\/behringer-live-rig\/assets\/og-preview\.jpg"/);
  assert.match(indexHtml, /property="og:image:width"\s+content="1200"/);
  assert.match(indexHtml, /property="og:image:height"\s+content="630"/);
  assert.match(indexHtml, /name="twitter:card"\s+content="summary_large_image"/);
  assert.match(indexHtml, /name="twitter:image"\s+content="https:\/\/alevoldon\.github\.io\/behringer-live-rig\/assets\/og-preview\.jpg"/);
});

test('lightweight 3D motion script is linked in index.html', () => {
  assert.match(indexHtml, /<script src="motion\.js(?:\?[^"]*)?" defer><\/script>/);
  assert.match(stylesCss, /\.hero-3d-canvas/);
});

test('mobile viewport, touch scrolling, and touch-target safeguards exist', () => {
  assert.match(indexHtml, /name="viewport"[^>]*viewport-fit=cover/);
  for (const cls of ['.tablist', '.filter-bar', '.diagram-wrap', '.seq-grid']) {
    const escaped = cls.replace('.', '\\.');
    assert.match(
      stylesCss,
      new RegExp(`${escaped}\\s*\\{[^}]*overflow-x:\\s*auto`),
      `Missing overflow-x: auto on ${cls}`
    );
    assert.match(
      stylesCss,
      new RegExp(`${escaped}\\s*\\{[^}]*-webkit-overflow-scrolling:\\s*touch`),
      `Missing touch scrolling on ${cls}`
    );
  }
  assert.match(stylesCss, /\.step-btn\s*\{\s*height:\s*44px/);
  assert.match(stylesCss, /\.track-toggle\s*\{\s*min-height:\s*44px/);
  assert.match(stylesCss, /@media\s*\(max-width:\s*400px\)/);
});

test('back-to-top anchor is on body rather than sticky header', () => {
  assert.match(indexHtml, /<body id="top">/);
  assert.doesNotMatch(indexHtml, /<header[^>]*id="top"/);
  assert.match(indexHtml, /href="#top"[^>]*data-i18n="footerTop"/);
});

test('mobile vertical routing tree and touch-action guards exist', () => {
  assert.match(indexHtml, /class="routing-mobile-tree"/);
  assert.match(stylesCss, /\.routing-mobile-tree\s*\{\s*display:\s*grid/);
  assert.match(stylesCss, /touch-action:\s*pan-x pan-y/);
  assert.match(stylesCss, /overscroll-behavior-x:\s*contain/);
});

test('About section links to GitHub repository and disclaimer', () => {
  assert.match(indexHtml, /id="about"/);
  assert.match(indexHtml, /href="https:\/\/github\.com\/ALEVOLDON\/behringer-live-rig"/);
  assert.match(indexHtml, /data-i18n="aboutDisclaimer"/);
});

test('3D gear carousel controls and slide-effect styles exist', () => {
  assert.match(indexHtml, /id="carouselPrev"/);
  assert.match(indexHtml, /id="carouselNext"/);
  assert.match(indexHtml, /id="carouselDots"/);
  assert.match(indexHtml, /id="carouselCounter"/);
  assert.match(stylesCss, /scroll-snap-type:\s*x mandatory/);
  assert.match(stylesCss, /@keyframes carousel-card-3d/);
});

test('GSAP ScrollTrigger CDN and scroll progress bar are wired', () => {
  assert.match(indexHtml, /gsap@3\.12\.7\/dist\/gsap\.min\.js/);
  assert.match(indexHtml, /gsap@3\.12\.7\/dist\/ScrollTrigger\.min\.js/);
  assert.match(indexHtml, /id="scrollProgress"/);
  assert.match(stylesCss, /\.scroll-progress/);
});
