import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { THEME_PAGES, themePageWishes } from '../js/data/theme-pages.js';
import { BIRTHDAY_AUDIENCES } from '../js/data/birthday-audiences.js';
import { OCCASIONS } from '../js/data/occasions.js';
import { THEMES } from '../js/data/themes.js';
import { normalize } from '../js/occasion-engine.js';
import { renderThemePage, themePage, pagePath, siteUrl } from '../tools/pages-lib.mjs';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const template = read('index.html');

test('trang theo theme: slug duy nhất, dịp đang bật và theme thuộc dịp đó', () => {
  const slugs = [...OCCASIONS.map((o) => o.slug), ...BIRTHDAY_AUDIENCES.map((a) => a.slug), ...THEME_PAGES.map((p) => p.slug)];
  assert.equal(new Set(slugs).size, slugs.length);
  for (const p of THEME_PAGES) {
    assert.match(p.slug, /^[a-z0-9-]+$/);
    const o = OCCASIONS.find((x) => x.id === p.occasion);
    assert.ok(o?.enabled, `${p.slug}: dịp ${p.occasion} không tồn tại hoặc đang tắt`);
    assert.ok(o.themeIds.includes(p.theme), `${p.slug}: theme ${p.theme} không thuộc dịp ${o.id}`);
    assert.ok(THEMES.some((t) => t.id === p.cover.theme), `${p.slug}: theme ảnh OG không tồn tại`);
    assert.ok(p.seoTitle.length <= 90 && p.seoTitle.endsWith('— Wishora'), `${p.slug}: seoTitle`);
    assert.ok(p.seoDescription.length >= 100 && p.seoDescription.length <= 200, `${p.slug}: seoDescription dài ${p.seoDescription.length}`);
    assert.ok(p.intro.length >= 2 && p.steps.length >= 3 && p.faq.length >= 3 && themePageWishes(p).length >= 8, `${p.slug}: nội dung quá mỏng`);
  }
});

test('lời chúc của trang theo theme: sạch, không emoji/hashtag, không trùng nhau và không trùng lời chúc của dịp', () => {
  for (const p of THEME_PAGES) {
    const o = OCCASIONS.find((x) => x.id === p.occasion);
    const taken = new Set(Object.values(o.messageTemplates).flat().map(normalize));
    for (const w of themePageWishes(p)) {
      const head = `${p.slug}: "${w.slice(0, 40)}…"`;
      assert.equal(w, w.trim(), head);
      assert.ok(w.length >= 40 && w.length <= 300, `${head} dài ${w.length}`);
      assert.ok(!/\p{Extended_Pictographic}|#\w|wishora/iu.test(w), `${head} có emoji/hashtag/tên Wishora`);
      assert.ok(/[à-ỹ]/i.test(w), `${head} không có dấu tiếng Việt`);
      assert.ok(!taken.has(normalize(w)), `${head} trùng lời chúc khác`);
      taken.add(normalize(w));
    }
  }
});

test('trang theo theme có trang tĩnh khớp index.html, chọn sẵn theme và được trang dịp, chân trang, sitemap link tới', () => {
  const site = siteUrl(template);
  for (const p of THEME_PAGES) {
    const file = pagePath(themePage(p));
    assert.ok(existsSync(new URL(`../${file}`, import.meta.url)), `thiếu ${file} (chạy \`npm run build:pages\`)`);
    const html = read(file);
    assert.equal(html, renderThemePage(template, p), `${file} đã cũ (chạy \`npm run build:pages\`)`);
    assert.ok(html.includes(`<meta name="wishora-occasion" content="${p.occasion}" />`));
    assert.ok(html.includes(`<meta name="wishora-theme" content="${p.theme}" />`));
    assert.ok(html.includes(`<link rel="canonical" href="${site}o/${p.slug}/" />`));
    assert.ok(html.includes(`<h1 id="create-title" tabindex="-1">${p.h1}</h1>`));
    assert.ok(html.includes('data-use-wish'), 'lời chúc mẫu dùng được ngay trong form');
    const link = `<a href="o/${p.slug}/">`;
    const o = OCCASIONS.find((x) => x.id === p.occasion);
    assert.ok(read(pagePath(o)).includes(link), `trang dịp ${o.slug} chưa link tới ${p.slug}`);
    assert.ok(template.includes(link), `chân trang index.html chưa link tới ${p.slug}`);
    assert.ok(read('sitemap.xml').includes(`<loc>${site}o/${p.slug}/</loc>`), `sitemap thiếu ${p.slug}`);
  }
});

test('app.js mở trang theo theme vào form của dịp với theme chọn sẵn', () => {
  const app = read('js/app.js');
  assert.match(app, /meta\[name="wishora-theme"\]/);
  assert.match(app, /routeHref\('create', \{ occasion: landing, theme: landingTheme/);
});
