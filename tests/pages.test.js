import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { OCCASIONS } from '../js/data/occasions.js';
import { renderPage, renderAudiencePage, audiencePage, themePage, audienceLinks, pagePath, ogPath, siteUrl, injectOccasionLinks, injectUpcomingLinks, upcomingLinks, sitemapXml, robotsTxt, wishPhrase, seoTitle } from '../tools/pages-lib.mjs';
import { BIRTHDAY_AUDIENCES, audienceWishes, audienceHeading } from '../js/data/birthday-audiences.js';
import { THEME_PAGES } from '../js/data/theme-pages.js';
import { upcoming } from '../js/occasion-engine.js';
import { shareBase, buildCardUrl, parseCardUrl } from '../js/url-state.js';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const template = read('index.html');
const enabled = OCCASIONS.filter((o) => o.enabled);

test('mỗi dịp có trang tĩnh khớp index.html hiện tại (chạy `npm run build:pages` nếu test này đỏ)', () => {
  for (const o of enabled) {
    assert.ok(existsSync(new URL(`../${pagePath(o)}`, import.meta.url)), `thiếu ${pagePath(o)}`);
    assert.equal(read(pagePath(o)), renderPage(template, o), `${pagePath(o)} đã cũ`);
  }
});

test('mỗi trang sinh nhật theo người nhận có trang tĩnh khớp index.html hiện tại (chạy `npm run build:pages` nếu đỏ)', () => {
  for (const a of BIRTHDAY_AUDIENCES) {
    const page = audiencePage(a);
    assert.ok(existsSync(new URL(`../${pagePath(page)}`, import.meta.url)), `thiếu ${pagePath(page)}`);
    assert.equal(read(pagePath(page)), renderAudiencePage(template, a), `${pagePath(page)} đã cũ`);
  }
});

test('mỗi dịp có ảnh OG 1200×630 riêng', () => {
  for (const o of [...enabled, ...BIRTHDAY_AUDIENCES.map(audiencePage), ...THEME_PAGES.map(themePage)]) {
    const f = new URL(`../${ogPath(o)}`, import.meta.url);
    assert.ok(existsSync(f) && statSync(f).size > 5000, `thiếu ${ogPath(o)}`);
    const buf = readFileSync(f);
    assert.equal(buf.readUInt32BE(16), 1200);
    assert.equal(buf.readUInt32BE(20), 630);
  }
});

test('metadata theo dịp: tiêu đề, ảnh, url trỏ đúng dịp', () => {
  const o = enabled.find((x) => x.id === 'women-day-20-10');
  const html = read(pagePath(o));
  const site = siteUrl(template);
  assert.match(html, /<title>Thiệp Ngày Phụ nữ Việt Nam 20\/10 online miễn phí — Wishora<\/title>/);
  assert.match(html, /property="og:title"\s+content="Thiệp Ngày Phụ nữ Việt Nam 20\/10 — Wishora"/, 'og:title giữ tên dịp gọn cho Zalo/Facebook');
  assert.ok(html.includes(`content="${site}o/women-day-20-10/"`));
  assert.ok(html.includes(`<link rel="canonical" href="${site}o/women-day-20-10/" />`));
  assert.ok(html.includes(`content="${site}assets/og/women-day-20-10.png"`));
  assert.ok(html.includes('<base href="../../" />'));
  assert.ok(html.includes('"@type":"BreadcrumbList"'));
});

test('trang theo dịp có sẵn nội dung của dịp trong HTML (không cần JS)', () => {
  for (const o of enabled) {
    const html = read(pagePath(o));
    assert.ok(html.includes(`<section class="prose occ-seo" data-occasion="${o.id}"`), o.id);
    assert.ok(html.includes('<div data-page="create">') && html.includes('<div data-page="home" hidden>'), `${o.id}: HTML ban đầu phải là form tạo thiệp`);
    for (const m of Object.values(o.messageTemplates).flat()) assert.ok(html.includes(m.replace(/&/g, '&amp;')), `${o.id}: thiếu lời chúc mẫu`);
  }
  const byId = (id) => enabled.find((o) => o.id === id);
  assert.equal(wishPhrase(byId('birthday')), 'Lời chúc sinh nhật');
  assert.equal(wishPhrase(byId('graduation')), 'Lời chúc mừng tốt nghiệp');
  assert.equal(wishPhrase(byId('thank-you')), 'Lời cảm ơn');
  assert.equal(wishPhrase(byId('free-wish')), 'Lời chúc tự do');
  assert.equal(seoTitle(byId('women-day-20-10')), 'Thiệp Ngày Phụ nữ Việt Nam 20/10 online miễn phí — Wishora');
  // Dịp có seo.title: {n} được thay bằng số lời chúc mẫu.
  assert.match(seoTitle(byId('tet')), /^\d+ lời chúc Tết 2027 Đinh Mùi hay \+ thiệp Tết online — Wishora$/);
});

test('trang sinh nhật theo người nhận: metadata, nội dung tĩnh và form chọn sẵn đúng người nhận', () => {
  const site = siteUrl(template);
  for (const a of BIRTHDAY_AUDIENCES) {
    const html = read(`o/${a.slug}/index.html`);
    const url = `${site}o/${a.slug}/`;
    assert.ok(html.includes(`<title>${a.seoTitle}</title>`), `${a.slug}: title`);
    assert.ok(html.includes(`name="description"\n      content="${a.seoDescription}"`) || html.includes(a.seoDescription), `${a.slug}: description`);
    assert.ok(html.includes(`<link rel="canonical" href="${url}" />`), `${a.slug}: canonical trỏ về chính nó`);
    assert.ok(html.includes(`content="${site}assets/og/${a.slug}.png"`), `${a.slug}: ảnh OG riêng`);
    assert.ok(html.includes('<meta name="wishora-occasion" content="birthday" />'), a.slug);
    assert.ok(html.includes(`<meta name="wishora-recipient" content="${a.relation}" />`), a.slug);
    assert.ok(html.includes(`<h1 id="create-title" tabindex="-1">${audienceHeading(a)}</h1>`), `${a.slug}: H1`);
    assert.ok(html.includes('<div data-page="create">') && html.includes('<div data-page="home" hidden>'), `${a.slug}: HTML ban đầu là form tạo thiệp`);
    assert.ok(html.includes(`data-occasion="birthday" data-recipient="${a.relation}"`), a.slug);
    for (const w of audienceWishes(a)) assert.ok(html.includes(w.replace(/&/g, '&amp;').replace(/"/g, '&quot;')), `${a.slug}: thiếu lời chúc trong HTML`);
    for (const g of a.groups) assert.ok(html.includes(`<h3>${g.title}</h3>`), `${a.slug}: thiếu nhóm ${g.title}`);
    const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.deepEqual(ld.itemListElement.map((x) => x.item), [site, `${site}o/birthday/`, url], `${a.slug}: breadcrumb 3 cấp`);
    // Link nội bộ: tới 9 trang còn lại, không tự trỏ về mình.
    assert.equal([...html.matchAll(/class="aud-links"[\s\S]*?<\/ul>/g)][0][0].match(/<li><a href="o\/sinh-nhat-/g).length, BIRTHDAY_AUDIENCES.length - 1);
    assert.ok(!audienceLinks(a.slug).includes(`o/${a.slug}/`));
  }
  // Nội dung các trang phải khác nhau, không chỉ đổi tên đối tượng: không có lời chúc nào xuất hiện ở hai trang.
  const bodies = BIRTHDAY_AUDIENCES.map((a) => new Set(audienceWishes(a)));
  for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) assert.ok([...bodies[i]].every((w) => !bodies[j].has(w)), `${i}/${j} có lời chúc trùng`);
  // Trang sinh nhật chung trỏ tới cả 10 trang theo người nhận.
  const generic = read('o/birthday/index.html');
  for (const a of BIRTHDAY_AUDIENCES) assert.ok(generic.includes(`<a href="o/${a.slug}/">${a.name}</a>`), `o/birthday/ thiếu link tới ${a.slug}`);
});

test('index.html: link tới mọi trang dịp, sitemap.xml và robots.txt khớp dữ liệu (chạy `npm run build:pages` nếu đỏ)', () => {
  assert.equal(template, injectOccasionLinks(template, enabled), 'vùng occasion-links của index.html đã cũ');
  for (const o of enabled) assert.ok(template.includes(`<a href="o/${o.slug}/">`), o.id);
  for (const a of BIRTHDAY_AUDIENCES) {
    assert.ok(template.includes(`<a href="o/${a.slug}/">${a.name}</a>`), `chân trang thiếu link tới ${a.slug}`);
    assert.ok(read('sitemap.xml').includes(`<loc>${siteUrl(template)}o/${a.slug}/</loc>`), `sitemap thiếu ${a.slug}`);
  }
  assert.equal(read('sitemap.xml'), sitemapXml(template, enabled));
  assert.equal(read('robots.txt'), robotsTxt(template));
});

test('trang chủ có link tĩnh tới dịp sắp đến; trang dịp để trống vùng này để không đổi theo tuần', () => {
  const items = upcoming(6, { today: '2026-10-23' });
  assert.deepEqual(items.slice(0, 2).map((x) => x.occasion.id), ['halloween', 'teachers-day-20-11']);
  const out = injectUpcomingLinks(template, items);
  const region = out.match(/<!-- upcoming-links:start[^>]*-->([\s\S]*?)<!-- upcoming-links:end -->/)[1];
  assert.equal([...region.matchAll(/<li class="upcoming-item">/g)].length, items.length);
  for (const { occasion: o } of items) assert.ok(region.includes(`<a href="o/${o.slug}/">${o.name}</a>`), `thiếu link tới ${o.slug}`);
  assert.ok(region.includes('Thứ bảy, 31/10/2026'), 'ngày của dịp');
  assert.ok(!/ngày nữa|còn \d+ ngày/.test(region), 'không ghi số ngày còn lại vào HTML tĩnh (sẽ cũ)');
  assert.equal(injectUpcomingLinks(out, items), out, 'chạy lại không đổi');
  assert.equal(injectUpcomingLinks(out, []), injectUpcomingLinks(template, []), 'danh sách rỗng đưa vùng về trạng thái ban đầu');
  assert.equal(upcomingLinks([]), '');

  // Trang chủ đang commit: mọi link trong vùng này trỏ tới một dịp có thật (nội dung cụ thể đổi theo ngày build).
  const live = template.match(/<!-- upcoming-links:start[^>]*-->([\s\S]*?)<!-- upcoming-links:end -->/)[1];
  for (const [, slug] of live.matchAll(/<a href="o\/([^/]+)\/">/g)) assert.ok(enabled.some((o) => o.slug === slug), `link tới dịp không có: ${slug}`);
  for (const o of enabled) assert.ok(!read(pagePath(o)).includes('upcoming-item"'), `${o.id}: trang dịp không được mang danh sách sắp đến`);
});

test('index.html: canonical, JSON-LD và tiêu đề dùng đúng gốc site', () => {
  const site = siteUrl(template);
  assert.ok(template.includes(`<link rel="canonical" href="${site}" />`));
  const ld = JSON.parse(template.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  for (const node of ld['@graph']) assert.ok(node.url.startsWith(site), `${node['@type']}: ${node.url}`);
  // app.js đặt lại document.title khi về trang chủ: phải trùng <title> của index.html.
  const title = template.match(/<title>([^<]*)<\/title>/)[1];
  assert.ok(read('js/app.js').includes(`home: '${title}'`), 'TITLES.home trong js/app.js khác <title> của index.html');
  // Link thiệp (có tên, lời chúc) được đánh dấu noindex ngay trong script đầu trang.
  assert.match(template, /if \(isCard\) \{[\s\S]*?robots\.content = "noindex"/);
});

test('link chia sẻ trỏ vào trang của dịp và vẫn đọc lại được', () => {
  assert.equal(shareBase('tet', 'https://x.test/wishora/'), 'https://x.test/wishora/o/tet/');
  const url = buildCardUrl({ occasion: 'tet', name: 'An', message: 'Chúc', theme: 'tet-traditional' }, shareBase('tet', 'https://x.test/wishora/'));
  assert.ok(url.startsWith('https://x.test/wishora/o/tet/?'));
  assert.equal(parseCardUrl(new URL(url).search).data.occasion, 'tet');
});

test('không còn trang/ảnh OG của dịp đã xóa', () => {
  const slugs = new Set([...enabled, ...BIRTHDAY_AUDIENCES, ...THEME_PAGES].map((o) => o.slug));
  for (const d of readdirSync(new URL('../o/', import.meta.url))) assert.ok(slugs.has(d), `o/${d} thừa`);
  for (const f of readdirSync(new URL('../assets/og/', import.meta.url))) {
    if (f !== 'og-image.png') assert.ok(slugs.has(f.replace(/\.png$/, '')), `assets/og/${f} thừa`);
  }
});
