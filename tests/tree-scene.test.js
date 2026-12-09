import test from 'node:test';
import assert from 'node:assert/strict';
import { TREE_RADIUS, RIBBON_TOP, RIBBON_BASE, treeParticles, ribbonUnit, ribbonLayout, graphemes, treeCamera, project } from '../js/tree-scene.js';
import { THEMES } from '../js/data/themes.js';
import { OCCASIONS } from '../js/data/occasions.js';

const EPS = 1e-9;

test('hạt sáng: cố định theo seed, nằm trong hình nón, màu hợp lệ, có đủ lá, dải đèn và vòng sáng', () => {
  const a = treeParticles(950);
  assert.deepEqual(a, treeParticles(950), 'cùng seed phải ra cùng một cây');
  assert.ok(a.length > 900 && a.length <= 950);
  for (const kind of ['leaf', 'lamp', 'ring']) assert.ok(a.some((q) => q.kind === kind), `thiếu ${kind}`);
  for (const q of a) {
    assert.ok(q.c >= 0 && q.c < 4 && Number.isInteger(q.c), `màu ${q.c}`);
    assert.ok(q.delay >= 0 && q.delay < 1.2, `delay ${q.delay}`);
    if (q.kind === 'ring') continue;
    assert.ok(q.y > 0 && q.y <= 1 + EPS, `y ${q.y}`);
    assert.ok(q.r <= TREE_RADIUS * q.y * 1.05 + EPS, `hạt ${q.kind} lọt ra ngoài mặt nón`);
  }
  // Mật độ đều theo diện tích: nửa dưới (rộng hơn) phải có nhiều lá hơn nửa trên.
  const leaves = a.filter((q) => q.kind === 'leaf');
  assert.ok(leaves.filter((q) => q.y > 0.5).length > 2 * leaves.filter((q) => q.y <= 0.5).length);
});

test('tách chữ theo grapheme: dấu tổ hợp và emoji ghép là một ký tự', () => {
  assert.deepEqual(graphemes('Nguyễn'.normalize('NFD')).length, 6);
  assert.deepEqual(graphemes('An 👩‍❤️‍👨'), ['A', 'n', ' ', '👩‍❤️‍👨']);
  assert.deepEqual(graphemes(''), []);
});

test('một lượt dải tên: gộp khoảng trắng, đo từng chữ, kết thúc bằng hạt sáng ngăn cách', () => {
  const unit = ribbonUnit('  Minh \n  Anh ', () => 0.03);
  assert.deepEqual(unit.map((u) => u.ch), ['M', 'i', 'n', 'h', ' ', 'A', 'n', 'h', null]);
  assert.ok(unit.at(-1).w > 0.03);
});

test('dải tên: xoắn từ gốc lên ngọn, chữ đọc trái sang phải, lặp tên cho tới ngọn', () => {
  const unit = ribbonUnit('Linh', () => 0.035);
  const L = ribbonLayout(unit);
  assert.ok(L.length > 3 * unit.length, `chỉ có ${L.length} chữ, tên không được lặp quanh cây`);
  assert.ok(L[0].y <= RIBBON_BASE && L.at(-1).y >= RIBBON_TOP);
  assert.ok(L.at(-1).y < RIBBON_TOP + 0.1, 'dải tên phải lên tới gần ngọn');
  for (let i = 1; i < L.length; i++) {
    assert.ok(L[i].y < L[i - 1].y, 'mỗi chữ cao hơn chữ trước');
    assert.ok(L[i].theta > L[i - 1].theta, 'góc tăng dần (mặt trước đọc trái sang phải)');
    assert.equal(L[i].i, i);
  }
  assert.deepEqual(L.slice(0, 5).map((x) => x.ch), ['L', 'i', 'n', 'h', null]);
  // Hai chữ liền nhau cách nhau đúng độ rộng của chữ trên cung tròn (không dồn cục ở ngọn).
  for (let i = 1; i < L.length; i++) {
    const r = (L[i].r + L[i - 1].r) / 2;
    const gap = r * (L[i].theta - L[i - 1].theta);
    assert.ok(gap > 0.02 && gap < 0.09, `khoảng cách ${gap.toFixed(3)} ở chữ ${i}`);
  }
});

test('dải tên: tên rỗng không có chữ, tên rất dài bị giới hạn số chữ', () => {
  assert.deepEqual(ribbonLayout([]), []);
  assert.deepEqual(ribbonLayout([{ ch: null, w: 0 }]), []);
  const long = ribbonLayout(ribbonUnit('x'.repeat(500), () => 0.001), { max: 50 });
  assert.equal(long.length, 50);
});

test('camera: cả cây (ngôi sao, thân, vòng sáng) nằm trong khung ở mọi tỉ lệ khung', () => {
  const pts = treeParticles(950);
  for (const [w, h] of [[351, 506], [1216, 480], [255, 330], [560, 600], [300, 900]]) {
    const cam = treeCamera(w, h);
    const out = {};
    for (const rot of [0, 1, 2.5, 4]) {
      for (const q of pts) {
        project(q.r, q.theta, q.y, rot, cam, out);
        assert.ok(out.x >= 0 && out.x <= w && out.y >= 0 && out.y <= h, `${w}×${h}: hạt ra ngoài (${out.x.toFixed(0)}, ${out.y.toFixed(0)})`);
      }
    }
    project(0, 0, -0.035, 0, cam, out); // ngôi sao
    assert.ok(out.y - cam.S * 0.06 > 0, `${w}×${h}: ngôi sao bị cắt`);
  }
});

test('phép chiếu: mặt trước gần hơn (to hơn) và thấp hơn mặt sau', () => {
  const cam = treeCamera(400, 500);
  const front = project(0.3, 0, 0.8, 0, cam);
  const back = project(0.3, Math.PI, 0.8, 0, cam);
  assert.ok(Math.abs(front.x - 200) < 1e-6 && front.front === 1);
  assert.ok(front.p > 1 && back.p < 1);
  assert.ok(front.y > back.y);
  assert.ok(Math.abs(project(0.3, Math.PI / 2, 0.8, 0, cam).x - 200) > 50, 'điểm bên hông lệch khỏi trục');
});

test('theme có cảnh: cấu hình hợp lệ và chỉ dùng cho Giáng sinh', () => {
  const withScene = THEMES.filter((t) => t.scene);
  assert.ok(withScene.length >= 1);
  for (const t of withScene) {
    assert.equal(t.scene.kind, 'tree', t.id);
    assert.ok(t.scene.colors.length === 4 && t.scene.colors.every((c) => /^#[0-9a-f]{6}$/i.test(c)), `${t.id}: colors phải là 4 màu #rrggbb`);
    for (const c of [t.scene.text, t.scene.glow]) assert.match(c, /^#[0-9a-f]{6}$/i);
    const users = OCCASIONS.filter((o) => o.themeIds.includes(t.id)).map((o) => o.id);
    assert.deepEqual(users, ['christmas'], `${t.id} chỉ hợp với Giáng sinh`);
  }
  assert.equal(OCCASIONS.find((o) => o.id === 'christmas').themeIds[0], 'starlight-tree', 'cây thông có tên là theme mặc định của Giáng sinh');
});
