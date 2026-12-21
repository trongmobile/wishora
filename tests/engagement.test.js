import test from 'node:test';
import assert from 'node:assert/strict';
import { OCCASIONS } from '../js/data/occasions.js';
import { getOccasion, featuredSeason, autoWishFor, suggestionsFor, UPCOMING_DAYS } from '../js/occasion-engine.js';

test('featuredSeason: 21/12/2026 → Giáng sinh còn 4 ngày', () => {
  const s = featuredSeason({ today: '2026-12-21' });
  assert.equal(s.occasion.id, 'christmas');
  assert.equal(s.next.days, 4);
});

test('featuredSeason: sau Giáng sinh chuyển sang dịp kế tiếp, đúng ngày thì tính là 0', () => {
  assert.equal(featuredSeason({ today: '2026-12-25' }).next.days, 0);
  assert.equal(featuredSeason({ today: '2026-12-26' }).occasion.id, 'new-year');
});

test('featuredSeason: trước Tết thì chọn dịp Tết gần nhất, không vượt quá maxDays', () => {
  const s = featuredSeason({ today: '2027-01-02' });
  assert.ok(['giao-thua', 'tet'].includes(s.occasion.id), s.occasion.id);
  assert.ok(s.next.days <= UPCOMING_DAYS);
  assert.equal(featuredSeason({ today: '2026-12-21', maxDays: 2 }), null);
});

test('autoWishFor: ô trống → điền gợi ý đầu tiên, cắt theo giới hạn', () => {
  assert.equal(autoWishFor({ current: '', auto: '', suggestions: ['A', 'B'], max: 100 }), 'A');
  assert.equal(autoWishFor({ current: '   ', auto: '', suggestions: ['Chúc mừng'], max: 4 }), 'Chúc');
});

test('autoWishFor: còn nguyên lời điền sẵn thì được thay theo dịp/mối quan hệ mới', () => {
  assert.equal(autoWishFor({ current: 'A', auto: 'A', suggestions: ['B'], max: 100 }), 'B');
  assert.equal(autoWishFor({ current: 'A', auto: 'A', suggestions: [], max: 100 }), '', 'dịp không có gợi ý → xóa lời điền sẵn cũ');
});

test('autoWishFor: lời người dùng tự viết hoặc tự chọn thì giữ nguyên (null)', () => {
  assert.equal(autoWishFor({ current: 'Lời của tôi', auto: 'A', suggestions: ['B'], max: 100 }), null);
  assert.equal(autoWishFor({ current: 'Gợi ý số 3', auto: '', suggestions: ['B'], max: 100 }), null);
});

test('mọi dịp bật đều có lời chúc gợi ý để điền sẵn (không để form trống lời chúc)', () => {
  for (const o of OCCASIONS.filter((x) => x.enabled)) {
    const list = suggestionsFor(getOccasion(o.id), '');
    assert.ok(list.length > 0 && list[0].trim(), `${o.id} thiếu lời chúc gợi ý mặc định`);
  }
});
