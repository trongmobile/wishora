/**
 * Cây thông Noel 3D bằng hạt sáng, tên người nhận quấn quanh cây như một dải đèn (trend "code cây thông Noel có tên").
 * Theme bật cảnh này bằng `scene: { kind: 'tree', ... }` (js/data/themes.js); greeting.js gắn/tháo cảnh theo theme.
 *
 * Toạ độ đơn vị của cây: đỉnh y = 0, gốc y = 1, bán kính tại độ cao y là TREE_RADIUS * y (hình nón), theta là góc quanh trục đứng.
 * Mỗi khung hình: xoay quanh trục đứng, nghiêng camera nhìn hơi từ trên xuống, chiếu phối cảnh rồi vẽ bằng canvas 2D.
 * Hạt sáng là ảnh gradient vẽ sẵn, cộng màu bằng 'lighter' nên không cần sắp xếp theo chiều sâu. Không dùng thư viện ngoài.
 * Phần hình học là hàm thuần, có test ở tests/tree-scene.test.js; phần vẽ chỉ chạy trên trình duyệt.
 */

export const TREE_RADIUS = 0.42;
export const RIBBON_TOP = 0.12; // dải tên dừng trước ngọn (chỗ ngôi sao)
export const RIBBON_BASE = 0.96;
export const RIBBON_PITCH = 0.3; // dải tên tụt xuống bao nhiêu sau mỗi vòng quanh cây
const RIBBON_OUT = 1.12; // dải tên nằm nhỉnh ra ngoài mặt nón để không chìm trong hạt sáng
const FONT_UNIT = 0.065; // cỡ chữ của dải tên (đơn vị cây)
const TAU = Math.PI * 2;

const DEFAULT_COLORS = ['#4dffb5', '#ffd56b', '#ff8fc8', '#ffffff'];
const COLOR_WEIGHTS = [0.44, 0.26, 0.2, 0.1];

/** PRNG có seed: cây giống hệt nhau mỗi lần mở thiệp. */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const pickWeighted = (rnd, weights) => {
  let u = rnd() * weights.reduce((s, w) => s + w, 0);
  for (let i = 0; i < weights.length; i++) if ((u -= weights[i]) <= 0) return i;
  return weights.length - 1;
};

/**
 * Hạt sáng của cây:
 *  - phần lớn rải trên mặt nón, mật độ đều theo diện tích (y = căn bậc hai của số ngẫu nhiên, vì chu vi tỉ lệ với y);
 *  - một dải đèn xoắn ốc nằm xen giữa các vòng của dải tên (lệch nửa bước xoắn);
 *  - một vòng hạt sáng trên mặt đất quanh gốc cây.
 * @returns {{y:number,theta:number,r:number,c:number,size:number,phase:number,speed:number,delay:number,kind:'leaf'|'lamp'|'ring'}[]}
 *   c: chỉ số màu trong bảng màu; delay: giây chờ trước khi hạt bay vào vị trí (gốc trước, ngọn sau).
 */
export function treeParticles(count = 760, { seed = 2512, colors = DEFAULT_COLORS.length } = {}) {
  const rnd = mulberry32(seed);
  const weights = COLOR_WEIGHTS.slice(0, colors);
  const out = [];
  const lamps = Math.round(count * 0.09);
  const ring = Math.round(count * 0.14);
  const leaves = count - lamps - ring;
  const delay = (y) => 0.1 + (1 - y) * 0.55 + rnd() * 0.25;

  for (let i = 0; i < leaves; i++) {
    const y = 0.03 + 0.97 * Math.sqrt(rnd());
    out.push({
      kind: 'leaf',
      y,
      theta: rnd() * TAU,
      r: TREE_RADIUS * y * (0.68 + 0.32 * Math.sqrt(rnd())),
      c: pickWeighted(rnd, weights),
      size: 0.55 + rnd() * 0.85,
      phase: rnd() * TAU,
      speed: 1.2 + rnd() * 3,
      delay: delay(y),
    });
  }
  // Dải đèn: cùng bước xoắn với dải tên, lệch nửa bước để hai dải xen kẽ nhau.
  const turns = (RIBBON_BASE - RIBBON_TOP) / RIBBON_PITCH;
  for (let i = 0; i < lamps; i++) {
    const theta = (i / lamps) * turns * TAU;
    const y = RIBBON_BASE + RIBBON_PITCH / 2 - (RIBBON_PITCH * theta) / TAU;
    if (y < 0.05 || y > 1) continue;
    out.push({ kind: 'lamp', y, theta, r: TREE_RADIUS * y * 1.04, c: 1 + (i % (colors - 1 || 1)), size: 1.35, phase: rnd() * TAU, speed: 2 + rnd() * 2, delay: delay(y) });
  }
  for (let i = 0; i < ring; i++) {
    out.push({
      kind: 'ring',
      y: 1.04 + (rnd() - 0.5) * 0.02,
      theta: rnd() * TAU,
      r: TREE_RADIUS * (1.05 + rnd() * 0.35),
      c: pickWeighted(rnd, weights),
      size: 0.45 + rnd() * 0.6,
      phase: rnd() * TAU,
      speed: 0.8 + rnd() * 2,
      delay: 0.05 + rnd() * 0.4,
    });
  }
  return out;
}

/** Tách chữ theo grapheme (chữ có dấu tổ hợp, emoji ghép vẫn là một ký tự). */
export function graphemes(text) {
  const s = String(text ?? '');
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    return [...new Intl.Segmenter('vi', { granularity: 'grapheme' }).segment(s)].map((x) => x.segment);
  }
  return Array.from(s);
}

/**
 * Một lượt của dải tên: các chữ của tên (khoảng trắng gộp lại) rồi một hạt sáng ngăn cách (ch = null).
 * @param {(ch:string)=>number} measure  độ rộng của một chữ theo đơn vị cây
 */
export function ribbonUnit(name, measure, { gap = FONT_UNIT * 1.7 } = {}) {
  const chars = graphemes(String(name ?? '').replace(/\s+/g, ' ').trim());
  return [...chars.map((ch) => ({ ch, w: measure(ch) })), { ch: null, w: gap }];
}

/**
 * Xếp dải tên dọc đường xoắn ốc từ gốc lên ngọn: mỗi chữ chiếm đúng độ rộng của nó trên cung tròn, tên được lặp lại
 * (ngăn bởi hạt sáng) cho tới khi chạm ngọn. Góc tăng dần nên ở mặt trước của cây chữ đọc từ trái sang phải.
 * @param {{ch:string|null,w:number}[]} unit  kết quả ribbonUnit
 * @returns {{ch:string|null,y:number,theta:number,r:number,i:number}[]}  i: thứ tự từ gốc lên (để "viết" dần tên quanh cây)
 */
export function ribbonLayout(unit, { pitch = RIBBON_PITCH, top = RIBBON_TOP, base = RIBBON_BASE, max = 180 } = {}) {
  const out = [];
  if (!unit.length || !unit.some((u) => u.w > 0)) return out;
  const yAt = (theta) => base - (pitch * theta) / TAU;
  let theta = 0;
  for (let k = 0; out.length < max; k++) {
    const g = unit[k % unit.length];
    const w = Math.max(g.w, 0.004);
    const r = TREE_RADIUS * Math.max(yAt(theta), 0.05) * RIBBON_OUT;
    const mid = theta + w / 2 / r;
    const y = yAt(mid);
    if (y < top) break;
    out.push({ ch: g.ch, y, theta: mid, r: TREE_RADIUS * y * RIBBON_OUT, i: out.length });
    theta += w / r;
  }
  return out;
}

/** Camera nhìn cây: S = số px của một đơn vị cây, (cx, cy) = tâm cây trên canvas. Cây (kể cả ngôi sao và vòng sáng) vừa khung. */
export function treeCamera(width, height, { tilt = 0.2, distance = 3.2 } = {}) {
  const S = Math.max(0, Math.min(height * 0.62, width * 0.84));
  return { S, cx: width / 2, cy: height * 0.48, D: distance, cosT: Math.cos(tilt), sinT: Math.sin(tilt) };
}

/** Chiếu điểm (r, theta, y) của cây đang xoay `rot` lên canvas. Ghi vào `out` để không tạo object mỗi khung hình. */
export function project(r, theta, y, rot, cam, out = {}) {
  const a = theta + rot;
  const x = r * Math.sin(a);
  const z = r * Math.cos(a); // > 0: phía người xem
  const yc = y - 0.5;
  const yt = yc * cam.cosT + z * cam.sinT; // nhìn hơi từ trên xuống: điểm phía trước thấp hơn
  const zt = z * cam.cosT - yc * cam.sinT;
  const p = cam.D / (cam.D - zt);
  out.x = cam.cx + x * p * cam.S;
  out.y = cam.cy + yt * p * cam.S;
  out.p = p;
  out.front = Math.cos(a); // 1: ngay mặt trước, -1: sau lưng cây
  return out;
}

// ------------------------------------------------------------------ Vẽ (chỉ chạy trên trình duyệt)

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOut = (v) => 1 - (1 - clamp01(v)) ** 3;
const easeBack = (v) => {
  const x = clamp01(v);
  return 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2;
};

const FORM_S = 1.4; // thời gian một hạt bay vào vị trí
const LETTERS_AT = 1.5; // tên bắt đầu được "viết" quanh cây, từ gốc lên ngọn…
const WRITE_S = 2.4; // …trong chừng ấy giây, tên dài hay ngắn cũng vậy
const STAR_AT = 1.5;
/** Tốc độ xoay của cây (rad/giây) — video dùng để tính góc theo thời gian. */
export const TREE_SPIN = 0.32;
/** Lúc cây đã thành hình và tên đã quấn hết quanh cây (giây tính từ lúc bắt đầu). */
export const TREE_FORMED_AT = LETTERS_AT + WRITE_S + 0.35;
const STILL_ROT = 0.35; // góc của khung hình tĩnh (tắt hiệu ứng)
const SPRITE_FONT = 64;

/** Ảnh hạt sáng: lõi trắng, quầng màu mờ dần. */
function dotSprite(color) {
  const c = document.createElement('canvas');
  c.width = c.height = 48;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(24, 24, 0, 24, 24, 24);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.16, color);
  grad.addColorStop(0.42, `${color}55`);
  grad.addColorStop(1, `${color}00`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 48, 48);
  return c;
}

const hex6 = (c) => (/^#[0-9a-f]{6}$/i.test(c) ? c : '#ffffff');

/**
 * Bộ vẽ cây thông, không gắn với canvas nào: mỗi lần vẽ nhận ctx đích, toạ độ là px logic của ctx (người gọi lo
 * devicePixelRatio/scale và xóa nền). Dùng chung cho cảnh trên thiệp (createTreeScene) và video MP4 (js/video-export.js).
 * @param {{name?:string, colors?:string[], text?:string, glow?:string, family?:string}} cfg
 *   colors: [lá, vàng, hồng, trắng]; text/glow: màu chữ và quầng sáng của dải tên; family: font của dải tên (font-family CSS)
 */
export function createTreePainter({ name = '', colors = DEFAULT_COLORS, text = '#fff4c8', glow = '#ffcf5a', family = 'serif' } = {}) {
  const palette = colors.map(hex6);
  const sprites = palette.map(dotSprite);
  const particles = treeParticles(950, { colors: palette.length });
  const snow = Array.from({ length: 56 }, (_, i) => {
    const r = mulberry32(900 + i);
    return { x: r(), y: r(), v: 0.025 + r() * 0.05, s: 0.6 + r() * 1.6, a: 0.35 + r() * 0.5, ph: r() * TAU };
  });

  let ctx = null; // ctx của lần vẽ hiện tại
  let cam = treeCamera(0, 0);
  let currentName = name;
  let font = family;
  let ribbon = [];
  const glyphs = new Map();
  const pt = {};
  const fontOf = (px) => `700 ${px}px ${font}`;

  /** Ảnh một chữ có quầng sáng, vẽ ở cỡ SPRITE_FONT rồi thu nhỏ khi dùng. */
  function glyph(ch) {
    let g = glyphs.get(ch);
    if (g) return g;
    const m = document.createElement('canvas').getContext('2d');
    m.font = fontOf(SPRITE_FONT);
    const w = Math.ceil(m.measureText(ch).width);
    const pad = 18;
    const c = document.createElement('canvas');
    c.width = w + pad * 2;
    c.height = Math.ceil(SPRITE_FONT * 1.45) + pad * 2;
    const x = c.getContext('2d');
    x.font = fontOf(SPRITE_FONT);
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.shadowColor = glow;
    x.shadowBlur = 16;
    x.fillStyle = text;
    x.fillText(ch, c.width / 2, c.height / 2);
    x.shadowBlur = 0;
    x.fillText(ch, c.width / 2, c.height / 2);
    g = { c, w };
    glyphs.set(ch, g);
    return g;
  }

  function buildRibbon() {
    const label = String(currentName ?? '').trim() || 'Merry Christmas';
    const measure = (ch) => (/^\s$/.test(ch) ? FONT_UNIT * 0.42 : (glyph(ch).w / SPRITE_FONT) * FONT_UNIT + FONT_UNIT * 0.06);
    ribbon = ribbonLayout(ribbonUnit(label, measure));
  }

  function drawGlow() {
    project(0, 0, 1.04, 0, cam, pt);
    const rx = cam.S * 0.62;
    ctx.save();
    ctx.translate(cam.cx, pt.y);
    ctx.scale(1, 0.26);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    g.addColorStop(0, `${palette[1]}40`);
    g.addColorStop(1, `${palette[1]}00`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function drawLetters(t, r, front) {
    const fs = FONT_UNIT * cam.S;
    const step = WRITE_S / Math.max(ribbon.length, 1);
    for (const L of ribbon) {
      const appear = easeOut((t - LETTERS_AT - L.i * step) / 0.35);
      if (appear <= 0) continue;
      project(L.r, L.theta, L.y, r, cam, pt);
      if (front !== pt.front > 0) continue;
      if (L.ch === null) {
        const s = fs * 0.9 * pt.p * (0.85 + 0.15 * Math.sin(t * 3 + L.i));
        ctx.globalAlpha = appear * (pt.front > 0 ? 1 : 0.35);
        ctx.globalCompositeOperation = 'lighter';
        ctx.drawImage(sprites[1], pt.x - s, pt.y - s, s * 2, s * 2);
        ctx.globalCompositeOperation = 'source-over';
        continue;
      }
      if (/^\s$/.test(L.ch)) continue;
      const g = glyph(L.ch);
      const k = (fs * pt.p) / SPRITE_FONT;
      const sx = Math.max(0.22, Math.abs(pt.front)); // chữ cong theo thân cây
      const w = g.c.width * k * sx;
      const h = g.c.height * k;
      ctx.globalAlpha = appear * (pt.front > 0 ? 0.55 + 0.45 * pt.front : 0.12 + 0.1 * -pt.front);
      ctx.drawImage(g.c, pt.x - w / 2, pt.y - h / 2, w, h);
    }
    ctx.globalAlpha = 1;
  }

  function drawParticles(t, r) {
    const base = cam.S * 0.021;
    ctx.globalCompositeOperation = 'lighter';
    for (const q of particles) {
      const f = easeOut((t - q.delay) / FORM_S);
      if (f <= 0) continue;
      const u = 1 - f; // hạt xoáy từ ngoài vào, từ dưới lên
      project(q.r * (1 + 1.8 * u), q.theta - 2.4 * u, q.y + 0.35 * u, r, cam, pt);
      const depth = 0.3 + 0.7 * (0.5 + 0.5 * pt.front);
      const tw = q.kind === 'lamp' ? 0.65 + 0.35 * Math.sin(t * q.speed + q.phase) : 0.55 + 0.45 * Math.sin(t * q.speed + q.phase);
      const a = f * depth * tw * (q.kind === 'ring' ? 0.7 : 1);
      if (a < 0.02) continue;
      const s = base * q.size * pt.p * (q.kind === 'lamp' ? 1.25 : 1);
      ctx.globalAlpha = a;
      ctx.drawImage(sprites[q.c] ?? sprites[0], pt.x - s, pt.y - s, s * 2, s * 2);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  function drawStar(t) {
    const k = easeBack((t - STAR_AT) / 0.6);
    if (k <= 0) return;
    project(0, 0, -0.035, 0, cam, pt);
    const R = cam.S * 0.055 * k * (1 + 0.06 * Math.sin(t * 2.2));
    ctx.save();
    ctx.translate(pt.x, pt.y);
    ctx.globalCompositeOperation = 'lighter';
    const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 3.2);
    halo.addColorStop(0, `${palette[1]}aa`);
    halo.addColorStop(1, `${palette[1]}00`);
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, R * 3.2, 0, TAU);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    ctx.rotate(Math.sin(t * 0.8) * 0.12);
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const rr = i % 2 ? R * 0.45 : R;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath();
    const fill = ctx.createLinearGradient(0, -R, 0, R);
    fill.addColorStop(0, '#fffbe6');
    fill.addColorStop(1, palette[1]);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  buildRibbon();

  return {
    /** Khung đặt cây (px logic của ctx): cây, ngôi sao và vòng sáng nằm gọn trong khung. */
    setBox(x, y, w, h) {
      cam = treeCamera(w, h);
      cam.cx += x;
      cam.cy += y;
    },
    setName(n) {
      if (n === currentName) return;
      currentName = n;
      buildRibbon();
    },
    /** Đổi font của dải tên (gọi lại sau khi font tải xong để đo và vẽ chữ bằng đúng font). */
    setFamily(f) {
      font = f || 'serif';
      glyphs.clear();
      buildRibbon();
    },
    /** Vẽ cây ở giây thứ t (hạt bay vào, tên được viết dần…), đang xoay góc rot. */
    drawTree(target, t, rot) {
      if (!cam.S) return;
      ctx = target;
      drawGlow();
      drawLetters(t, rot, false);
      drawParticles(t, rot);
      drawLetters(t, rot, true);
      drawStar(t);
      ctx = null;
    },
    /** Tuyết rơi trong vùng (x, y, w, h); moving = false: tuyết đứng yên. */
    drawSnow(target, t, x, y, w, h, moving = true) {
      target.fillStyle = '#ffffff';
      for (const f of snow) {
        const sy = y + ((f.y + (moving ? t * f.v : 0)) % 1) * (h + 20) - 10;
        const sx = x + f.x * w + Math.sin(t * 0.7 + f.ph) * 10;
        target.globalAlpha = f.a;
        target.beginPath();
        target.arc(sx, sy, f.s, 0, TAU);
        target.fill();
      }
      target.globalAlpha = 1;
    },
  };
}

/**
 * Gắn cảnh cây thông vào `host` (một khối có kích thước; canvas phủ kín khối).
 * @param {{name?:string, colors?:string[], text?:string, glow?:string}} cfg  xem createTreePainter; font của dải tên là --font-display của theme
 * @returns {{setName(n:string):void, play():void, still():void, stop():void, destroy():void}}
 *   play: hạt bay vào thành cây rồi xoay mãi; still: một khung hình tĩnh (tắt hiệu ứng); stop: dừng (thiệp quay về màn hình mở đầu).
 */
export function createTreeScene(host, cfg = {}) {
  const canvas = document.createElement('canvas');
  canvas.className = 'scene-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  host.replaceChildren(canvas);
  const ctx = canvas.getContext('2d');
  const readFont = () => getComputedStyle(host).getPropertyValue('--font-display').trim() || 'serif';
  let family = readFont();
  const painter = createTreePainter({ ...cfg, family });

  let W = 0;
  let H = 0;
  let mode = 'idle'; // idle | play | still
  let raf = 0;
  let t0 = 0;
  let last = 0;
  let rot = 0;
  let spinBoost = 0; // vận tốc thêm do người xem vuốt
  let visible = true;

  function draw(t, r) {
    if (!W || !H) return;
    ctx.clearRect(0, 0, W, H);
    painter.drawTree(ctx, t, r);
    painter.drawSnow(ctx, t, 0, 0, W, H, mode === 'play');
  }
  const redrawStill = () => mode === 'still' && draw(99, rot);

  function resize() {
    const rect = host.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = rect.width;
    H = rect.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    painter.setBox(0, 0, W, H);
    redrawStill();
  }

  function tick(now) {
    raf = 0;
    if (mode !== 'play' || !visible) return;
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    spinBoost *= 0.94;
    rot += (TREE_SPIN + spinBoost) * dt;
    draw((now - t0) / 1000, rot);
    raf = requestAnimationFrame(tick);
  }
  const loop = () => {
    if (!raf && mode === 'play' && visible) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  };
  const halt = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  // ---------- vuốt ngang để xoay cây (dọc vẫn cuộn trang: touch-action pan-y)
  let dragX = null;
  canvas.addEventListener('pointerdown', (e) => {
    dragX = e.clientX;
    canvas.setPointerCapture?.(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (dragX === null) return;
    const dx = e.clientX - dragX;
    dragX = e.clientX;
    rot += dx * 0.008;
    spinBoost = Math.max(-4, Math.min(4, dx * 0.12));
    redrawStill();
  });
  const endDrag = () => (dragX = null);
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
  ro?.observe(host);
  // Không vẽ khi cây ra khỏi màn hình (ví dụ live preview đã cuộn qua).
  const io =
    typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(([e]) => {
          visible = e.isIntersecting;
          if (visible) loop();
          else halt();
        })
      : null;
  io?.observe(host);
  resize();

  // Font của dải tên (font hiển thị của theme) có thể chưa tải xong: tải xong thì đo và vẽ lại chữ.
  document.fonts?.load(`700 64px ${family}`, String(cfg.name || 'Merry Christmas')).then(() => {
    painter.setFamily(family);
    redrawStill();
  }, () => {});

  return {
    setName(n) {
      painter.setName(n);
      redrawStill();
    },
    play() {
      const f = readFont();
      if (f !== family) painter.setFamily((family = f));
      mode = 'play';
      t0 = performance.now();
      rot = 0;
      spinBoost = 0;
      halt();
      loop();
    },
    still() {
      mode = 'still';
      halt();
      rot = STILL_ROT;
      draw(99, rot);
    },
    stop() {
      mode = 'idle';
      halt();
    },
    destroy() {
      mode = 'idle';
      halt();
      ro?.disconnect();
      io?.disconnect();
      host.replaceChildren();
    },
  };
}
