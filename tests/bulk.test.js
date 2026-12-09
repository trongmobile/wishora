import test from 'node:test';
import assert from 'node:assert/strict';
import { parseNames, fillTemplate, hasPlaceholder, buildBulk, toTsv, linksOnly, toCsv, BULK_MAX, LONG_URL } from '../js/bulk-lib.js';
import { parseCardUrl } from '../js/url-state.js';

const BASE = 'https://example.test/wishora/o/tet/';
const input = (over = {}) => ({ template: 'Chúc {tên} năm mới an khang!', names: ['Lan'], occasion: 'tet', theme: 'tet-traditional', ...over });

test('{tên} nhận mọi dạng viết, kể cả chữ hoa, có khoảng trắng, không dấu và Unicode tổ hợp', () => {
  assert.equal(fillTemplate('Chào {tên}, {Tên}, {TÊN}, { ten } và {tên}!', 'An'), 'Chào An, An, An, An và An!');
  assert.equal(fillTemplate('Chào {tên}', 'An'), 'Chào An', 'ê dạng tổ hợp (NFD)');
  assert.equal(fillTemplate('Giá $& và $1 không phải mẫu: {tên}', '$&'), 'Giá $& và $1 không phải mẫu: $&', 'ký tự đặc biệt của replace không bị diễn giải');
  assert.equal(fillTemplate('Không có biến', 'An'), 'Không có biến');
  assert.equal(hasPlaceholder('xin chào {Tên}'), true);
  assert.equal(hasPlaceholder('xin chào {họ}'), false);
});

test('parseNames: giữ thứ tự và tên trùng, bỏ dòng trống, gạch đầu dòng, số thứ tự, cột thứ hai', () => {
  const { names, duplicates } = parseNames('Chị Lan\r\n  Anh Tuấn \n\n1. Cô Hương\n- Bác Hùng\n• Ông Ba\n"Chú Tư"\nChị Lan\nAnh Minh\t0901234567\n   \n');
  assert.deepEqual(names, ['Chị Lan', 'Anh Tuấn', 'Cô Hương', 'Bác Hùng', 'Ông Ba', 'Chú Tư', 'Chị Lan', 'Anh Minh']);
  assert.equal(duplicates, 1);
  assert.deepEqual(parseNames('').names, []);
  assert.deepEqual(parseNames(undefined).names, []);
});

test('parseNames: tên trùng không phân biệt hoa thường và dạng Unicode', () => {
  assert.equal(parseNames('Lan\nLAN\nlan').duplicates, 2);
  assert.equal(parseNames('Hùng\nHùng').duplicates, 1);
});

test('buildBulk: mỗi tên một liên kết mở được, đúng tên và lời chúc, có người gửi và utm_campaign=bulk', () => {
  const out = buildBulk(input({ names: ['Chị Lan', 'Anh Tuấn'], from: 'Hoa Mai', title: 'Tri ân khách hàng' }), BASE);
  assert.equal(out.ok, 2);
  assert.equal(out.failed, 0);
  out.rows.forEach((r, i) => {
    assert.ok(r.url.startsWith(BASE), r.url);
    assert.equal(new URL(r.url).searchParams.get('utm_campaign'), 'bulk');
    const card = parseCardUrl(new URL(r.url).search);
    assert.equal(card.kind, 'card');
    assert.equal(card.data.name, ['Chị Lan', 'Anh Tuấn'][i]);
    assert.equal(card.data.message, `Chúc ${['Chị Lan', 'Anh Tuấn'][i]} năm mới an khang!`);
    assert.equal(card.data.from, 'Hoa Mai');
    assert.equal(card.data.title, 'Tri ân khách hàng');
    assert.ok(!r.url.includes('+'), 'khoảng trắng mã hóa %20');
  });
  assert.notEqual(out.rows[0].url, out.rows[1].url);
});

test('buildBulk: tên trùng cho cùng một liên kết; dòng lỗi có lý do và không làm hỏng dòng khác', () => {
  const out = buildBulk(input({ names: ['Lan', 'x'.repeat(61), 'Lan'] }), BASE);
  assert.equal(out.rows[0].url, out.rows[2].url);
  assert.equal(out.rows[1].url, '');
  assert.match(out.rows[1].error, /60/);
  assert.deepEqual([out.ok, out.failed], [2, 1]);
});

test('buildBulk: lời chúc dài quá sau khi thay {tên} bị báo lỗi riêng cho người có tên dài', () => {
  const template = `${'a'.repeat(980)} {tên} {tên}`;
  const out = buildBulk(input({ template, names: ['An', 'Nguyễn Văn Thành Đạt'] }), BASE);
  assert.equal(out.rows[0].error, '');
  assert.match(out.rows[1].error, /1\.000/);
});

test('buildBulk: đánh dấu liên kết quá dài, dữ liệu sai bị chặn, giới hạn số người', () => {
  const longTpl = 'Chúc mừng năm mới 🎉 '.repeat(40) + '{tên}';
  assert.equal(buildBulk(input({ template: longTpl }), BASE).rows[0].long, true);
  assert.ok(buildBulk(input({ template: longTpl }), BASE).rows[0].url.length > LONG_URL);
  assert.equal(buildBulk(input(), BASE).rows[0].long, false);
  assert.match(buildBulk(input({ theme: 'khong-co' }), BASE).rows[0].error, /Theme/);
  assert.match(buildBulk(input({ from: 'x'.repeat(61) }), BASE).rows[0].error, /gửi/);
  const many = Array.from({ length: BULK_MAX + 25 }, (_, i) => `Người ${i}`);
  assert.equal(buildBulk(input({ names: many }), BASE).rows.length, BULK_MAX);
});

test('buildBulk: tắt hiệu ứng được mang theo trong từng liên kết', () => {
  const { rows } = buildBulk(input({ anim: false, sound: false }), BASE);
  assert.equal(new URL(rows[0].url).searchParams.get('effects'), 'off,mute');
});

test('xuất TSV / cột liên kết / CSV giữ đúng thứ tự dòng, dòng lỗi rõ ràng', () => {
  const { rows } = buildBulk(input({ names: ['Lan', 'x'.repeat(61), 'Bình "Bi"'] }), BASE);
  const tsv = toTsv(rows).split('\n');
  assert.equal(tsv.length, 3);
  assert.equal(tsv[0], `Lan\t${rows[0].url}`);
  assert.match(tsv[1], /\tLỖI: /);
  assert.deepEqual(linksOnly(rows).split('\n'), [rows[0].url, '', rows[2].url]);
  const csv = toCsv(rows);
  assert.ok(csv.startsWith('﻿Tên,Liên kết,Ghi chú\r\n'), 'có BOM UTF-8 cho Excel');
  assert.ok(csv.includes('"Bình ""Bi"""'), 'dấu nháy kép được escape');
  assert.equal(csv.trim().split('\r\n').length, 4);
});
