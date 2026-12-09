/** Thư viện dùng chung cho build trang theo dịp: sinh HTML (có meta riêng, nội dung SEO), HTML ảnh OG, sitemap. */
import { getTheme } from '../js/data/themes.js';
import { CATEGORIES, OCCASIONS } from '../js/data/occasions.js';
import { BIRTHDAY_AUDIENCES, audienceHeading } from '../js/data/birthday-audiences.js';
import { THEME_PAGES } from '../js/data/theme-pages.js';
import { RELATIONS } from '../js/data/messages.js';
import { formatDate } from '../js/calendar.js';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** URL gốc của site, lấy từ og:url trong index.html (không hardcode ở nơi khác). */
export function siteUrl(template) {
  const m = template.match(/<meta\s+property="og:url"\s+content="([^"]+)"/);
  if (!m) throw new Error('index.html thiếu og:url');
  return m[1].endsWith('/') ? m[1] : `${m[1]}/`;
}

const setMeta = (html, attr, key, value) => {
  const re = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`index.html thiếu meta ${key}`);
  return html.replace(re, (_, a, b) => `${a}${esc(value)}${b}`);
};

/** Thay đúng một chuỗi cố định của index.html; thiếu thì báo lỗi thay vì âm thầm sinh trang sai. */
const swap = (html, from, to) => {
  if (!html.includes(from)) throw new Error(`index.html thiếu: ${from}`);
  return html.replace(from, () => to);
};

const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

export const pagePath = (o) => `o/${o.slug}/index.html`;
export const ogPath = (o) => `assets/og/${o.slug}.png`;

// Tên dịp đứng giữa câu ("Thiệp …", "Lời chúc …"): tên riêng giữ nguyên, tên chung viết thường chữ đầu.
const PROPER_NAME = /^(Tết|Ngày|Quốc tế|Valentine|White Day|Halloween|Giáng sinh)/;
export const topicOf = (o) => (PROPER_NAME.test(o.name) ? o.name : o.name[0].toLowerCase() + o.name.slice(1));

/** "Lời chúc sinh nhật", "Lời chúc mừng tốt nghiệp", "Lời cảm ơn", "Lời chúc tự do"… */
export function wishPhrase(o) {
  const t = topicOf(o);
  if (t.startsWith('lời ')) return `L${t.slice(1)}`;
  return /^(chúc|cảm ơn|xin lỗi)/.test(t) ? `Lời ${t}` : `Lời chúc ${t}`;
}

/** Số lời chúc mẫu hiện trên trang dịp (đếm giống occasionContent). */
export function wishCount(o) {
  const t = o.messageTemplates;
  return (t.default ?? []).length + Object.entries(t)
    .filter(([rel, items]) => rel !== 'default' && RELATIONS[rel] && items.length)
    .reduce((n, [, items]) => n + items.length, 0);
}

/** Thay {n} bằng số lời chúc mẫu, để tiêu đề tự đúng khi workflow SEO hằng tuần thêm lời chúc. */
const fillSeo = (text, o) => text.replaceAll('{n}', String(wishCount(o)));

/** Tiêu đề trang cho Google (từ khóa trước, thương hiệu sau). og:title vẫn là tên dịp gọn vì người nhận thiệp thấy nó trên Zalo/Facebook.
 * Dịp có `seo.title` trong occasions.js thì dùng nó (dịp theo mùa, kèm năm); còn lại dùng mẫu chung. */
export const seoTitle = (o) => (o.seo?.title ? fillSeo(o.seo.title, o) : `Thiệp ${topicOf(o)} online miễn phí — Wishora`);

const WEEKDAYS = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const NTH = ['', 'đầu tiên', 'thứ hai', 'thứ ba', 'thứ tư'];

/** Câu mô tả ngày của dịp, không phụ thuộc năm (trang tĩnh không được cũ theo thời gian). */
function dateText(o) {
  const c = o.dateConfig;
  if (o.dateType === 'fixed') return `Diễn ra ngày ${c.day}/${c.month} hằng năm.`;
  if (o.dateType === 'lunar') return 'Tính theo âm lịch nên ngày dương lịch thay đổi mỗi năm.';
  if (o.dateType === 'rule' && c.byCountry.VN) {
    const r = c.byCountry.VN;
    return `Tại Việt Nam là ${WEEKDAYS[r.weekday]} ${NTH[r.nth]} của tháng ${r.month}.`;
  }
  if (o.dateType === 'rule') return 'Ngày thay đổi theo từng quốc gia.';
  return 'Gửi bất cứ lúc nào bạn muốn.';
}

/**
 * Khối nội dung tĩnh của trang theo dịp: lời chúc mẫu nhóm theo người nhận (khớp cách người dùng tìm trên Google,
 * ví dụ "lời chúc 20/10 cho mẹ"). Nằm ngay trong HTML để Google đọc được mà không cần chạy JS.
 */
const list = (items) =>
  `<ul class="wish-list">${items.map((m) => `\n              <li><p>${esc(m)}</p><button type="button" class="btn btn-text btn-sm" data-use-wish>Dùng lời chúc này</button></li>`).join('')}\n            </ul>`;

export function occasionContent(o) {
  const phrase = wishPhrase(o);
  // Mô tả đã nêu ngày (01/01, Mùng 1, tháng 5…) thì không lặp lại câu về ngày.
  const intro = /\d/.test(o.description) ? o.description : `${o.description} ${dateText(o)}`;
  const groups = Object.entries(o.messageTemplates)
    .filter(([rel, items]) => rel !== 'default' && RELATIONS[rel] && items.length)
    .map(([rel, items]) => `\n            <h3>${esc(`${phrase} cho ${RELATIONS[rel].toLowerCase()}`)}</h3>\n            ${list(items)}`);
  return `<section class="prose occ-seo" data-occasion="${esc(o.id)}" aria-labelledby="occ-seo-title">
            <h2 id="occ-seo-title">${esc(phrase)} hay, ý nghĩa</h2>
            <p>${esc(intro)} Chọn một mẫu bên dưới để dùng ngay, sửa lại cho đúng giọng của bạn rồi gửi thiệp bằng một đường link qua Zalo, Messenger — miễn phí, không cần đăng ký.</p>
            ${list(o.messageTemplates.default ?? [])}${groups.join('')}${themePageBlock(o)}${o.id === 'birthday' ? birthdayAudienceBlock() : ''}
          </section>`;
}

/** Trên trang dịp: giới thiệu + link tới các trang theo theme của dịp (o/cay-thong-noel-co-ten/ trên trang Giáng sinh). */
function themePageBlock(o) {
  return THEME_PAGES.filter((p) => p.occasion === o.id)
    .map((p) => `\n            <h2>${esc(p.name)}</h2>\n            <p>${esc(p.teaser)} <a href="o/${esc(p.slug)}/">${esc(p.linkText)}</a></p>`)
    .join('');
}

// ---------------------------------------------------------------- Trang sinh nhật theo người nhận (o/sinh-nhat-me/…)
const BIRTHDAY = OCCASIONS.find((o) => o.id === 'birthday');
const lowerFirst = (t) => t[0].toLowerCase() + t.slice(1);

/** Mô tả trang theo người nhận dưới dạng một "dịp" tối thiểu để dùng chung pagePath/ogPath/ogHtml (slug, tên, minh họa). */
export const audiencePage = (a) => ({ slug: a.slug, name: a.name, category: 'birthday', cover: a.cover });

/** Link tới các trang sinh nhật theo người nhận (trừ trang đang xem): vừa giúp người đọc đi tiếp, vừa là liên kết nội bộ cho Google. */
export function audienceLinks(exceptSlug = '') {
  const items = BIRTHDAY_AUDIENCES.filter((a) => a.slug !== exceptSlug).map((a) => `\n              <li><a href="o/${esc(a.slug)}/">${esc(a.name)}</a></li>`);
  return `<ul class="aud-links">${items.join('')}\n            </ul>`;
}

function birthdayAudienceBlock() {
  return `\n            <h2>Lời chúc sinh nhật theo từng người</h2>\n            <p>Mỗi người nhận một giọng riêng. Chọn trang đúng với người bạn muốn chúc để có lời chúc viết riêng cho họ.</p>\n            ${audienceLinks()}`;
}

/** Nội dung tĩnh của trang theo người nhận: mở đầu, lời chúc nhóm theo giọng/tình huống, gợi ý cách viết, link tới các trang khác. */
export function audienceContent(a) {
  const groups = a.groups.map((g) => `\n            <h3>${esc(g.title)}</h3>\n            ${list(g.wishes)}`).join('');
  const tips = a.tips.items.map((t) => `\n              <li>${esc(t)}</li>`).join('');
  return `<section class="prose occ-seo" data-occasion="${esc(BIRTHDAY.id)}" data-recipient="${esc(a.relation)}" aria-labelledby="occ-seo-title">
            <h2 id="occ-seo-title">Lời chúc sinh nhật cho ${esc(a.who)} hay, ý nghĩa</h2>
            ${a.intro.map((p) => `<p>${esc(p)}</p>`).join('\n            ')}
            <p>Chọn một mẫu bên dưới để dùng ngay, sửa lại cho đúng giọng của bạn rồi gửi thiệp bằng một đường link qua Zalo, Messenger — miễn phí, không cần đăng ký.</p>${groups}
            <h2>${esc(a.tips.title)}</h2>
            <ul>${tips}
            </ul>
            <h2>Thiệp sinh nhật cho người khác</h2>
            ${audienceLinks(a.slug)}
            <p><a href="o/birthday/">Xem lời chúc sinh nhật chung cho mọi người</a>. Cần chúc nhiều người cùng lúc? <a href="?page=bulk&amp;occasion=birthday" data-nav>Gửi hàng loạt</a>: viết một mẫu có {tên}, dán danh sách tên, nhận về mỗi người một liên kết thiệp riêng.</p>
          </section>`;
}

/**
 * Dựng một trang tĩnh từ index.html: metadata riêng (tiêu đề SEO, mô tả, og:*, canonical, breadcrumb), HTML ban đầu là form tạo thiệp
 * (không nháy trang chủ, crawler không chạy JS cũng thấy đúng nội dung) và khối nội dung của trang.
 * `recipient`: id mối quan hệ cho trang theo người nhận (form chọn sẵn); `theme`: theme chọn sẵn (trang theo theme);
 * `crumbs`: [{ name, item }] sau mục "Wishora".
 */
function buildPage(template, { occasionId, recipient = '', theme = '', seoTitle: titleSeo, seoDesc, ogTitle, ogDesc, url, image, imageAlt, crumbs, h1, content }) {
  const site = siteUrl(template);
  const meta = `\n    <meta name="wishora-occasion" content="${esc(occasionId)}" />${recipient ? `\n    <meta name="wishora-recipient" content="${esc(recipient)}" />` : ''}${theme ? `\n    <meta name="wishora-theme" content="${esc(theme)}" />` : ''}`;
  let h = template.replace(/<title>[^<]*<\/title>/, `<title>${esc(titleSeo)}</title>`);
  h = h.replace(/(<meta charset="utf-8" \/>)/, `$1\n    <base href="../../" />${meta}`);
  for (const [attr, key, v] of [
    ['name', 'description', seoDesc], ['property', 'og:title', ogTitle], ['property', 'og:description', ogDesc], ['property', 'og:url', url],
    ['property', 'og:image', image], ['property', 'og:image:alt', imageAlt],
    ['name', 'twitter:title', ogTitle], ['name', 'twitter:description', ogDesc], ['name', 'twitter:image', image],
  ]) h = setMeta(h, attr, key, v);

  if (!/<link rel="canonical" href="[^"]*" \/>/.test(h)) throw new Error('index.html thiếu link canonical');
  h = h.replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${esc(url)}" />`);
  if (!/<script type="application\/ld\+json">[\s\S]*?<\/script>/.test(h)) throw new Error('index.html thiếu JSON-LD');
  h = h.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, () =>
    jsonLd({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [{ name: 'Wishora', item: site }, ...crumbs].map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.item })),
    }),
  );

  h = swap(h, '<div data-page="home">', '<div data-page="home" hidden>');
  h = swap(h, '<div data-page="create" hidden>', '<div data-page="create">');
  h = swap(h, '<h1 id="create-title" tabindex="-1">Tạo thiệp của bạn</h1>', `<h1 id="create-title" tabindex="-1">${esc(h1)}</h1>`);
  h = swap(h, '<!-- occasion-content -->', content);
  // Danh sách "sắp đến" phụ thuộc ngày build: để trống ở các trang này (đang ẩn) để chúng không đổi theo tuần.
  return injectUpcomingLinks(h, []);
}

/** Trang tĩnh cho một dịp: cùng app, khác metadata và có sẵn nội dung của dịp (crawler không chạy JS nên phải có sẵn trong HTML). */
export function renderPage(template, o) {
  const site = siteUrl(template);
  const title = `Thiệp ${o.name} — Wishora`;
  const desc = `${o.description} Tạo thiệp chúc mừng cá nhân hóa và gửi bằng một đường link.`;
  const url = `${site}o/${o.slug}/`;
  return buildPage(template, {
    occasionId: o.id,
    seoTitle: seoTitle(o),
    seoDesc: o.seo?.description ? fillSeo(o.seo.description, o) : `${o.description} Lời chúc mẫu có sẵn, tạo thiệp online miễn phí, gửi bằng một link.`,
    ogTitle: title,
    ogDesc: desc,
    url,
    image: `${site}${ogPath(o)}`,
    imageAlt: `${o.name} — thiệp chúc mừng Wishora`,
    crumbs: [{ name: title.replace(/ — Wishora$/, ''), item: url }],
    h1: `Tạo thiệp ${o.name}`,
    content: occasionContent(o),
  });
}

/**
 * Trang tĩnh sinh nhật cho một người nhận (o/sinh-nhat-me/…). Cùng app và cùng dịp `birthday`, nhưng có tiêu đề SEO, nội dung và
 * ảnh OG riêng; mở trang trần sẽ vào form sinh nhật với mối quan hệ đã chọn sẵn (meta wishora-recipient, xem js/app.js).
 */
export function renderAudiencePage(template, a) {
  const site = siteUrl(template);
  const page = audiencePage(a);
  const title = `Thiệp ${lowerFirst(a.name)} — Wishora`;
  const url = `${site}o/${a.slug}/`;
  const birthdayUrl = `${site}o/${BIRTHDAY.slug}/`;
  return buildPage(template, {
    occasionId: BIRTHDAY.id,
    recipient: a.relation,
    seoTitle: a.seoTitle,
    seoDesc: a.seoDescription,
    ogTitle: title,
    ogDesc: `Thiệp sinh nhật cho ${a.who}: chọn lời chúc, tạo thiệp cá nhân hóa và gửi bằng một đường link.`,
    url,
    image: `${site}${ogPath(page)}`,
    imageAlt: `${a.name} — thiệp chúc mừng Wishora`,
    crumbs: [
      { name: `Thiệp ${BIRTHDAY.name}`, item: birthdayUrl },
      { name: title.replace(/ — Wishora$/, ''), item: url },
    ],
    h1: audienceHeading(a),
    content: audienceContent(a),
  });
}

// ---------------------------------------------------------------- Trang theo theme (o/cay-thong-noel-co-ten/…)
const occasionOf = (p) => OCCASIONS.find((o) => o.id === p.occasion);

/** Trang theo theme dưới dạng một "dịp" tối thiểu để dùng chung pagePath/ogPath/ogHtml. */
export const themePage = (p) => ({ slug: p.slug, name: p.name, category: occasionOf(p).category, cover: p.cover });

/** Nội dung tĩnh của trang theo theme: mở đầu, các bước, lời chúc đi kèm, hỏi đáp, link về trang dịp. */
export function themePageContent(p) {
  const o = occasionOf(p);
  const steps = p.steps.map((t) => `\n              <li>${esc(t)}</li>`).join('');
  const groups = p.groups.map((g) => `\n            <h3>${esc(g.title)}</h3>\n            ${list(g.wishes)}`).join('');
  const faq = p.faq.map((f) => `\n            <h3>${esc(f.q)}</h3>\n            <p>${esc(f.a)}</p>`).join('');
  return `<section class="prose occ-seo" data-occasion="${esc(o.id)}" aria-labelledby="occ-seo-title">
            <h2 id="occ-seo-title">${esc(p.name)}: không cần code, gửi bằng một đường link</h2>
            ${p.intro.map((t) => `<p>${esc(t)}</p>`).join('\n            ')}
            <h2>Cách tạo ${esc(lowerFirst(p.name))}</h2>
            <ol>${steps}
            </ol>
            <h2>Lời chúc gửi kèm ${esc(lowerFirst(p.name))}</h2>
            <p>Chọn một mẫu để dùng ngay, sửa lại cho đúng giọng của bạn. Lời chúc hiện ngay dưới cây thông.</p>${groups}
            <h2>Câu hỏi thường gặp</h2>${faq}
            <p><a href="o/${esc(o.slug)}/">Xem thêm lời chúc ${esc(topicOf(o))}</a>. Cần gửi cho nhiều người? <a href="?page=bulk&amp;occasion=${esc(o.id)}" data-nav>Gửi hàng loạt</a>: viết một mẫu có {tên}, dán danh sách tên, nhận về mỗi người một liên kết riêng.</p>
          </section>`;
}

/** Trang tĩnh theo theme: cùng app và cùng dịp, mở trang trần sẽ vào form của dịp với theme đã chọn sẵn (meta wishora-theme). */
export function renderThemePage(template, p) {
  const site = siteUrl(template);
  const o = occasionOf(p);
  const url = `${site}o/${p.slug}/`;
  return buildPage(template, {
    occasionId: o.id,
    theme: p.theme,
    seoTitle: p.seoTitle,
    seoDesc: p.seoDescription,
    ogTitle: `${p.name} — Wishora`,
    ogDesc: p.ogDescription,
    url,
    image: `${site}${ogPath(themePage(p))}`,
    imageAlt: `${p.name} — thiệp chúc mừng Wishora`,
    crumbs: [
      { name: `Thiệp ${o.name}`, item: `${site}o/${o.slug}/` },
      { name: p.name, item: url },
    ],
    h1: p.h1,
    content: themePageContent(p),
  });
}

// ---------------------------------------------------------------- Link tĩnh tới dịp sắp đến (trang chủ)
const UPCOMING_RE = /(<!-- upcoming-links:start[^>]*-->)[\s\S]*?(\n[ \t]*<!-- upcoming-links:end -->)/;

/**
 * Các dịp sắp đến dưới dạng link thường (`<a href="o/<dịp>/">`) trong HTML của trang chủ. Danh sách trong HTML là do JS dựng nên Google
 * không chắc đọc được; link tĩnh từ trang chủ báo cho Google biết dịp nào đang đến gần. Cùng khung với renderHome (js/pages.js)
 * để không nháy khi JS thay vào. Không ghi số ngày còn lại vì HTML tĩnh sẽ cũ trước lần build kế tiếp. `items`: kết quả upcoming().
 */
export function upcomingLinks(items) {
  return items
    .map(({ occasion: o, next }) => {
      const art = o.cover.image ? `<img class="up-img" src="${esc(o.cover.image)}" alt="" width="120" height="120" decoding="async" />` : `<span class="up-emoji">${esc(o.cover.glyph)}</span>`;
      return `              <li class="upcoming-item">
                <span class="up-glyph" data-theme="${esc(o.cover.theme)}" aria-hidden="true">${art}</span>
                <div class="up-info"><h3><a href="o/${esc(o.slug)}/">${esc(o.name)}</a></h3><p>${esc(formatDate(next.date))}</p></div>
                <a class="btn btn-primary btn-sm" href="o/${esc(o.slug)}/">Tạo thiệp</a>
              </li>`;
    })
    .join('\n');
}

/** Ghi lại vùng upcoming-links trong index.html (giữ nguyên phần còn lại). */
export function injectUpcomingLinks(template, items) {
  if (!UPCOMING_RE.test(template)) throw new Error('index.html thiếu vùng upcoming-links');
  return template.replace(UPCOMING_RE, (_, start, end) => `${start}${items.length ? `\n${upcomingLinks(items)}` : ''}${end}`);
}

// ---------------------------------------------------------------- Liên kết tới mọi trang dịp (chân trang của index.html)
const LINKS_RE = /(<!-- occasion-links:start[^>]*-->)[\s\S]*?(\n[ \t]*<!-- occasion-links:end -->)/;

/**
 * Danh sách link tĩnh tới o/<dịp>/ theo danh mục, để Google tìm thấy và truyền liên kết nội bộ cho từng trang dịp.
 * Nhóm "Sinh nhật theo người nhận" (trang o/sinh-nhat-me/…) đứng ngay sau nhóm Sinh nhật; trang theo theme đứng ngay sau dịp của nó.
 */
export function occasionLinks(list) {
  const group = (label, items) =>
    `          <div class="fl-group">\n            <p class="fl-cat">${esc(label)}</p>\n            <ul>\n${items
      .map(([slug, name]) => `              <li><a href="o/${esc(slug)}/">${esc(name)}</a></li>`)
      .join('\n')}\n            </ul>\n          </div>`;
  const groups = Object.entries(CATEGORIES)
    .map(([cat, label]) => [cat, label, list.filter((o) => o.category === cat)])
    .filter(([, , items]) => items.length)
    .flatMap(([cat, label, items]) => {
      const g = group(label, items.flatMap((o) => [[o.slug, o.name], ...THEME_PAGES.filter((p) => p.occasion === o.id).map((p) => [p.slug, p.name])]));
      return cat === 'birthday' ? [g, group('Sinh nhật theo người nhận', BIRTHDAY_AUDIENCES.map((a) => [a.slug, a.name]))] : [g];
    });
  return groups.join('\n');
}

/** Ghi lại vùng occasion-links trong index.html (giữ nguyên phần còn lại). */
export function injectOccasionLinks(template, list) {
  if (!LINKS_RE.test(template)) throw new Error('index.html thiếu vùng occasion-links');
  return template.replace(LINKS_RE, (_, start, end) => `${start}\n${occasionLinks(list)}${end}`);
}

// ---------------------------------------------------------------- sitemap.xml + robots.txt
export function sitemapXml(template, list) {
  const site = siteUrl(template);
  const urls = [site, ...[...list, ...BIRTHDAY_AUDIENCES, ...THEME_PAGES].map((o) => `${site}o/${o.slug}/`)];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${esc(u)}</loc></url>`).join('\n')}
</urlset>
`;
}

/** Chỉ có hiệu lực khi site nằm ở gốc domain (domain riêng); trên <user>.github.io/<repo>/ Google đọc robots.txt ở gốc domain. */
export const robotsTxt = (template) => `User-agent: *
Allow: /

Sitemap: ${siteUrl(template)}sitemap.xml
`;

const LOGO = `<svg viewBox="0 0 32 32" width="56" height="56"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6b8f"/><stop offset=".55" stop-color="#d62f5c"/><stop offset="1" stop-color="#8b2fc9"/></linearGradient></defs><rect width="32" height="32" rx="10" fill="url(#g)"/><path d="M7 12.5l4.4 11 4.6-9.2 4.6 9.2 4.4-11" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 4.6c.5 2 1.1 2.6 3 3.1-1.9.5-2.5 1.1-3 3.1-.5-2-1.1-2.6-3-3.1 1.9-.5 2.5-1.1 3-3.1z" fill="#ffd166"/></svg>`;

/**
 * HTML 1200×630 của ảnh OG một dịp, dùng biến CSS của chính theme đại diện. `root` là đường dẫn file:// tới thư mục dự án.
 * Theme có `scene` (cây thông 3D…) thì vẽ luôn cảnh đó ở nửa trái, tên trên cảnh là `cover.name`: cần Chrome chạy với
 * --allow-file-access-from-files để module js/ tải được qua file:// (build-pages.mjs đã bật).
 */
export function ogHtml(o, root) {
  const theme = getTheme(o.cover.theme);
  const [a = '', b = ''] = theme.decor ?? [];
  const scene = theme.scene
    ? `<div class="scene"></div>
<script type="module">import { createTreeScene } from '${root}/js/tree-scene.js';
createTreeScene(document.querySelector('.scene'), ${JSON.stringify({ ...theme.scene, name: o.cover.name ?? '' }).replace(/</g, '\\u003c')}).still();</script>`
    : '';
  return `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;800&family=Cormorant+Garamond:wght@500;600&family=Dancing+Script:wght@600;700&family=Lora:wght@500;600&family=Pacifico&family=Playfair+Display:wght@600;700&family=Quicksand:wght@500;700&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${root}/css/themes.css">
<style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;position:relative;display:grid;place-items:center;padding-bottom:70px;font-family:var(--font-body,"Be Vietnam Pro",sans-serif);background:var(--bg);color:var(--ink)}
.art{position:absolute;font-size:130px;line-height:1;opacity:.9}
.a1{left:60px;top:40px;transform:rotate(-12deg)} .a2{right:60px;bottom:90px;transform:rotate(10deg)}
.panel{position:relative;width:840px;padding:36px 60px 40px;text-align:center;background:var(--panel-bg);border:var(--panel-border);border-radius:var(--panel-radius);box-shadow:var(--panel-shadow)}
.glyph{font-size:104px;line-height:1;margin-bottom:6px;height:124px;display:grid;place-items:center}
.glyph img{height:124px;width:auto;filter:drop-shadow(0 8px 14px rgba(0,0,0,.35))}
.cat{font-size:22px;letter-spacing:.14em;text-transform:uppercase;font-weight:600;color:var(--ink-soft)}
h1{font-family:var(--font-display);font-size:62px;line-height:1.12;margin:8px 0 12px;font-weight:700;color:var(--name-color,var(--ink));background-image:var(--name-fill,none);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:var(--name-fill-color,currentColor);text-shadow:var(--name-shadow,none)}
.sub{font-size:30px;color:var(--ink-soft)}
.brand{position:absolute;left:0;right:0;bottom:30px;display:flex;justify-content:center;align-items:center;gap:14px;color:var(--ink-soft);font-size:26px}
.brand b{font-size:34px;font-weight:800;letter-spacing:-.5px;color:var(--ink)}
.has-scene{place-items:center end;padding:0 64px 70px 0}
.has-scene .scene{position:absolute;left:24px;top:0;width:560px;height:600px}
.has-scene .panel{width:560px;padding:34px 40px 38px}
.has-scene .glyph{display:none}
.has-scene h1{font-size:54px;text-wrap:balance}
</style></head>
<body data-theme="${esc(theme.id)}"${scene ? ' class="has-scene"' : ''}>${scene}
<span class="art a1">${esc(a)}</span><span class="art a2">${esc(b)}</span>
<div class="panel"><div class="glyph">${o.cover.image ? `<img src="${root}/${esc(o.cover.image)}" height="124">` : esc(o.cover.glyph)}</div><div class="cat">${esc(CATEGORIES[o.category])}</div><h1>${esc(o.name)}</h1><p class="sub">Một lời chúc dành cho bạn</p></div>
<div class="brand">${LOGO}<b>Wishora</b><span>· Gửi lời thương, trao niềm vui</span></div>
</body></html>`;
}
