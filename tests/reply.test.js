import test from 'node:test';
import assert from 'node:assert/strict';
import { OCCASIONS } from '../js/data/occasions.js';
import { getOccasion } from '../js/occasion-engine.js';
import { replyAction, replyOccasion } from '../js/reply.js';

const params = (href) => Object.fromEntries(new URLSearchParams(href.slice(1)));

test('đáp lại cùng dịp: người gửi thành người nhận, người nhận thành người gửi', () => {
  const r = replyAction(getOccasion('tet'), { name: 'Mẹ yêu', from: 'Lan' });
  assert.equal(r.label, 'Gửi thiệp đáp lại cho Lan');
  assert.deepEqual(params(r.href), { page: 'create', occasion: 'tet', to: 'Lan', from: 'Mẹ yêu' });
  assert.equal(r.occasionId, 'tet');
});

test('dịp một chiều (sinh nhật, 20/11…) đáp lại bằng lời cảm ơn', () => {
  for (const id of ['birthday', 'teachers-day-20-11', 'mothers-day', 'graduation', 'newborn']) {
    const r = replyAction(getOccasion(id), { name: 'An', from: 'Bình' });
    assert.equal(params(r.href).occasion, 'thank-you', id);
    assert.equal(r.label, 'Gửi lời cảm ơn đáp lại cho Bình', id);
    assert.equal(r.occasionId, id, 'thống kê ghi dịp của thiệp vừa mở');
  }
});

test('thiệp không có người gửi: vẫn có nút, chỉ không điền sẵn người nhận', () => {
  const r = replyAction(getOccasion('christmas'), { name: 'An' });
  assert.equal(r.label, 'Gửi thiệp đáp lại');
  assert.deepEqual(params(r.href), { page: 'create', occasion: 'christmas', from: 'An' });
});

test('tên được làm sạch và cắt theo giới hạn, mã hóa an toàn trong link', () => {
  const r = replyAction(getOccasion('tet'), { name: 'A&B=C', from: `${'x'.repeat(80)}\n#` });
  const p = params(r.href);
  assert.equal(p.from, 'A&B=C');
  assert.equal(p.to.length, 60);
  assert.ok(!r.href.includes('\n'));
});

test('khai báo reply của các dịp trỏ tới dịp có thật và không trỏ về chính nó', () => {
  for (const o of OCCASIONS.filter((x) => x.reply)) {
    assert.ok(getOccasion(o.reply), `${o.id}: reply ${o.reply} không tồn tại`);
    assert.notEqual(o.reply, o.id, `${o.id}: reply trỏ về chính nó`);
    assert.equal(replyOccasion(o).id, o.reply);
  }
  assert.equal(replyOccasion(getOccasion('tet')).id, 'tet');
});
