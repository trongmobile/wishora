import test from 'node:test';
import assert from 'node:assert/strict';
import { BIRTHDAY_AUDIENCES, audienceWishes, audienceByRelation, audienceHeading } from '../js/data/birthday-audiences.js';
import { OCCASIONS } from '../js/data/occasions.js';
import { RELATIONS, MESSAGES } from '../js/data/messages.js';
import { THEMES } from '../js/data/themes.js';
import { normalize } from '../js/occasion-engine.js';

const birthday = OCCASIONS.find((o) => o.id === 'birthday');
const all = BIRTHDAY_AUDIENCES.flatMap((a) => audienceWishes(a).map((w) => ({ slug: a.slug, w })));

test('10 đối tượng: slug duy nhất, không trùng slug dịp, quan hệ hợp lệ và chọn được trong form sinh nhật', () => {
  assert.equal(BIRTHDAY_AUDIENCES.length, 10);
  assert.deepEqual(BIRTHDAY_AUDIENCES.map((a) => a.relation).sort(), ['bestfriend', 'boss', 'child', 'colleague', 'father', 'husband', 'lover', 'mother', 'teacher', 'wife']);
  const slugs = [...OCCASIONS.map((o) => o.slug), ...BIRTHDAY_AUDIENCES.map((a) => a.slug)];
  assert.equal(new Set(slugs).size, slugs.length, 'slug trùng');
  assert.equal(new Set(BIRTHDAY_AUDIENCES.map((a) => a.relation)).size, BIRTHDAY_AUDIENCES.length, 'mỗi quan hệ chỉ một trang');
  for (const a of BIRTHDAY_AUDIENCES) {
    assert.match(a.slug, /^sinh-nhat-[a-z-]+$/, a.slug);
    assert.ok(RELATIONS[a.relation], `${a.slug}: quan hệ ${a.relation}`);
    assert.ok(birthday.suggestedRecipients.includes(a.relation), `${a.slug}: form sinh nhật không có chip ${a.relation}`);
    assert.ok(THEMES.some((t) => t.id === a.cover.theme), `${a.slug}: theme ảnh OG ${a.cover.theme}`);
    assert.equal(audienceByRelation(a.relation), a);
  }
});

test('mỗi trang đủ dày: nhiều lời chúc, nhiều nhóm, mở đầu và mẹo viết; tiêu đề/mô tả SEO đúng cỡ', () => {
  for (const a of BIRTHDAY_AUDIENCES) {
    const n = audienceWishes(a).length;
    assert.ok(n >= 12, `${a.slug}: chỉ ${n} lời chúc (cần ≥ 12)`);
    assert.ok(a.groups.length >= 3 && a.groups.every((g) => g.title && g.wishes.length >= 3), `${a.slug}: cần ≥ 3 nhóm, mỗi nhóm ≥ 3 lời chúc`);
    assert.ok(a.intro.length >= 2 && a.intro.every((p) => p.length >= 120), `${a.slug}: mở đầu quá mỏng`);
    assert.ok(a.tips.title && a.tips.items.length >= 4 && a.tips.items.every((t) => t.length >= 40), `${a.slug}: mẹo viết quá mỏng`);
    assert.ok(a.seoTitle.length >= 45 && a.seoTitle.length <= 75 && a.seoTitle.endsWith('— Wishora'), `${a.slug}: tiêu đề ${a.seoTitle.length} ký tự`);
    assert.ok(a.seoDescription.length >= 120 && a.seoDescription.length <= 200, `${a.slug}: mô tả ${a.seoDescription.length} ký tự`);
    assert.ok(normalize(a.seoTitle).includes(normalize(a.who)) && normalize(a.seoDescription).includes(normalize(a.who)), `${a.slug}: tiêu đề/mô tả phải nhắc "${a.who}"`);
    assert.ok(normalize(a.seoTitle).includes('sinh nhat'), a.slug);
    assert.equal(audienceHeading(a), `Tạo thiệp sinh nhật cho ${a.who}`);
  }
});

test('lời chúc: độ dài hợp lý, sạch, không emoji/hashtag, không trùng và không gần trùng nhau giữa các trang', () => {
  const seen = new Map();
  const starts = new Map();
  for (const { slug, w } of all) {
    const head = `${slug}: "${w.slice(0, 40)}…"`;
    assert.equal(w, w.trim(), `${head} thừa khoảng trắng`);
    assert.ok(w.length >= 40 && w.length <= 400, `${head} dài ${w.length} (cho phép 40–400)`);
    assert.ok(!/[\u0000-\u001f\u007f]/.test(w), `${head} có ký tự điều khiển`);
    assert.ok(!/\p{Extended_Pictographic}|#\w|wishora/iu.test(w), `${head} có emoji/hashtag/tên Wishora`);
    assert.ok(/[à-ỹ]/i.test(w), `${head} không có dấu tiếng Việt`);
    const key = normalize(w);
    assert.ok(!seen.has(key), `${head} trùng với ${seen.get(key)}`);
    seen.set(key, slug);
    // Hai lời chúc mở đầu giống nhau 6 từ đầu là dấu hiệu "đổi tên đối tượng" (trang mỏng) hoặc lặp ý.
    const first = key.split(/\s+/).slice(0, 6).join(' ');
    assert.ok(!starts.has(first) || starts.get(first) === slug, `${head} mở đầu giống một lời chúc của ${starts.get(first)}`);
    starts.set(first, slug);
  }
});

test('lời chúc theo đối tượng không trùng lời chúc sinh nhật chung (trang o/birthday/ không lặp nội dung)', () => {
  const generic = new Set(Object.values(MESSAGES.birthday).flat().map(normalize));
  for (const { slug, w } of all) assert.ok(!generic.has(normalize(w)), `${slug}: "${w.slice(0, 40)}…" trùng lời chúc sinh nhật chung`);
});

test('mỗi trang dùng xưng hô đúng người nhận', () => {
  const text = (slug) => audienceWishes(BIRTHDAY_AUDIENCES.find((a) => a.slug === slug)).join(' ');
  // \b của JS chỉ hiểu ASCII nên dùng lookaround theo chữ cái Unicode.
  const word = (w) => new RegExp(`(?<!\\p{L})${w}(?!\\p{L})`, 'iu');
  for (const slug of ['sinh-nhat-me', 'sinh-nhat-bo']) assert.match(text(slug), word('con'), slug);
  assert.match(text('sinh-nhat-vo'), word('anh'));
  assert.match(text('sinh-nhat-vo'), word('em'));
  assert.match(text('sinh-nhat-chong'), word('em'));
  assert.match(text('sinh-nhat-chong'), word('anh'));
  assert.match(text('sinh-nhat-sep'), word('sếp'));
  assert.match(text('sinh-nhat-sep'), word('kính chúc'));
  assert.match(text('sinh-nhat-con'), word('ba mẹ'));
  assert.match(text('sinh-nhat-co-giao'), word('cô'));
});
