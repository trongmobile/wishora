/**
 * Cấu hình theme (phần JS). Phần giao diện tương ứng nằm ở css/themes.css
 * trong khối [data-theme="<id>"]. Thêm theme mới: xem README.
 *
 * group   : nhóm theme (birthday | tet | women | love | vietnam | intl | general) — dùng cho bộ sưu tập
 * seal    : ký tự trên con dấu phong bì (mặc định ♥)
 * decor   : [góc trên-trái, góc dưới-phải, huy hiệu trên khung chữ] — ký tự trang trí tĩnh
 * confetti: null = không bắn confetti (dành cho dịp trang trọng)
 * reducedMotion.staticAmbient: khi tắt hiệu ứng / giảm chuyển động vẫn hiện hạt trang trí đứng yên
 * sample  : chữ hiển thị trong ảnh thu nhỏ
 * intro   : 'gift' | 'envelope'  — vật thể ở màn hình mở đầu
 * ambient : hạt trang trí nền  (motion: rise | fall | twinkle | drift)
 * confetti: màu + ký tự dùng cho confetti khi mở thiệp
 * scene   : cảnh vẽ bằng canvas ở đầu màn hình chúc mừng (không bắt buộc). { kind: 'tree', colors, text, glow }: cây thông 3D
 *           hạt sáng có tên người nhận quấn quanh (js/tree-scene.js) — colors: [lá, vàng, hồng, trắng], text/glow: màu dải tên
 */
import { AUTO_THEMES } from './themes-auto.js';

const b = (id, name, description, colors, intro, extra) => ({ id, name, description, colors, intro, ...extra });

const BIRTHDAY_THEMES = [
  {
    id: 'rose',
    name: 'Rose Romance',
    description: 'Hồng pastel, hoa hồng, trái tim và ánh sáng dịu dàng.',
    colors: ['#ffb8cd', '#d62f5c', '#fff5f8'],
    intro: 'envelope',
    ambient: { chars: ['🌹', '💗', '🌸', '✨'], count: 16, motion: 'rise' },
    confetti: { colors: ['#ff7aa2', '#ffc2d4', '#d62f5c', '#fff'], chars: ['💗', '🌹', '🌸'], charRatio: 0.35 },
  },
  {
    id: 'galaxy',
    name: 'Midnight Galaxy',
    description: 'Nền xanh đêm, sao lấp lánh và ánh sáng vũ trụ.',
    colors: ['#0b1030', '#7c6cff', '#7dd3fc'],
    intro: 'gift',
    ambient: { chars: ['✦', '✧', '⋆', '★', '·'], count: 34, motion: 'twinkle' },
    confetti: { colors: ['#7dd3fc', '#c4b5fd', '#f0abfc', '#fde68a'], chars: ['✦', '★'], charRatio: 0.4 },
  },
  {
    id: 'candy',
    name: 'Candy Party',
    description: 'Màu sắc rực rỡ, bóng bay và confetti vui nhộn.',
    colors: ['#ffd23f', '#ff3d81', '#2ec4ff'],
    intro: 'gift',
    ambient: { chars: ['🎈', '🎈', '🍭', '🍬', '⭐'], count: 14, motion: 'rise' },
    confetti: { colors: ['#ff3d81', '#ffd23f', '#2ec4ff', '#7bd957', '#a36bff'], chars: ['🎉', '⭐'], charRatio: 0.12 },
  },
  {
    id: 'gold',
    name: 'Elegant Gold',
    description: 'Đen và vàng gold sang trọng, pháo sáng tinh tế.',
    colors: ['#0d0b08', '#d4af37', '#f6e7b4'],
    intro: 'gift',
    ambient: { chars: ['✦', '✧', '·', '✨'], count: 24, motion: 'twinkle' },
    confetti: { colors: ['#d4af37', '#f6e7b4', '#b8902b', '#fff6d6'], chars: [], charRatio: 0 },
  },
  {
    id: 'pastel',
    name: 'Cute Pastel',
    description: 'Lavender và mint, mây bồng bềnh cùng hình minh họa dễ thương.',
    colors: ['#d9ccff', '#a7ecd5', '#fff'],
    intro: 'envelope',
    ambient: { chars: ['☁️', '⭐', '🌈', '🧸', '💜', '🍬'], count: 12, motion: 'drift' },
    confetti: { colors: ['#c9b6ff', '#a7ecd5', '#ffd6e8', '#fff3a8'], chars: ['⭐', '💜'], charRatio: 0.2 },
  },
  {
    id: 'floral',
    name: 'Floral Garden',
    description: 'Hoa lá xanh mát, những cánh hoa nở nhẹ nhàng.',
    colors: ['#cfe8c8', '#3f7d4e', '#ffe3ea'],
    intro: 'envelope',
    ambient: { chars: ['🌸', '🌼', '🍃', '🌿', '🌷'], count: 16, motion: 'fall' },
    confetti: { colors: ['#8fc58a', '#ffb3c6', '#fff3b0', '#3f7d4e'], chars: ['🌸', '🍃'], charRatio: 0.5 },
  },
  b('neon-arcade', 'Neon Arcade', 'Nền tím đen, viền neon hồng và xanh như máy game thùng.', ['#1a0b3d', '#ff2bd6', '#22e6ff'], 'gift', {
    sample: 'Level Up Tuổi Mới', decor: ['🎮', '👾', '🕹️'],
    ambient: { chars: ['⚡', '👾', '🎮', '✦', '★'], count: 22, motion: 'twinkle' }, confetti: { colors: ['#ff2bd6', '#22e6ff', '#fff25a', '#8b5cff'], chars: ['⚡', '👾'], charRatio: 0.2 },
  }),
  b('sunset-beach', 'Sunset Beach', 'Hoàng hôn cam hồng trên biển, cọ xanh và nắng ấm mùa hè.', ['#ffb36b', '#ff5f7e', '#ffe7b8'], 'gift', {
    sample: 'Hè Rực Rỡ Tuổi Mới', decor: ['🌴', '🐚', '☀️'],
    ambient: { chars: ['🌴', '🐚', '☀️', '🍹', '🌺'], count: 14, motion: 'drift' }, confetti: { colors: ['#ff5f7e', '#ffb36b', '#ffe066', '#2ec4b6'], chars: ['🌺', '☀️'], charRatio: 0.2 },
  }),
  b('ocean-splash', 'Ocean Splash', 'Xanh biển và bọt nước mát lành, cá nhỏ bơi lượn.', ['#bfeeff', '#1a8fcf', '#eaffff'], 'gift', {
    sample: 'Tuổi Mới Tràn Sóng Vui', decor: ['🐠', '🫧', '🐚'],
    ambient: { chars: ['🫧', '🐠', '🐟', '🌊', '🐚'], count: 18, motion: 'rise' }, confetti: { colors: ['#1a8fcf', '#5fd3ff', '#ffffff', '#2ec4b6'], chars: ['🫧', '🐠'], charRatio: 0.25 },
  }),
  b('strawberry-cake', 'Strawberry Cake', 'Kem dâu hồng ngọt ngào, bánh kem và những quả dâu tươi.', ['#ffd6e0', '#e8456b', '#fff6f2'], 'envelope', {
    sample: 'Ngọt Ngào Ngày Sinh', decor: ['🍰', '🍓', '🧁'],
    ambient: { chars: ['🍓', '🧁', '🍰', '🎂', '🍬'], count: 14, motion: 'fall' }, confetti: { colors: ['#e8456b', '#ffb3c6', '#fff3b0', '#ffffff'], chars: ['🍓', '🧁'], charRatio: 0.25 },
  }),
  b('dino-party', 'Dino Party', 'Xanh lá khủng long, dấu chân và lá cây cho bé thích phiêu lưu.', ['#c9ee9a', '#2f9e44', '#fff7d1'], 'gift', {
    sample: 'Gầm Gừ Chúc Mừng', decor: ['🦕', '🌴', '🥚'],
    ambient: { chars: ['🦕', '🦖', '🌿', '🥚', '🌴'], count: 12, motion: 'drift' }, confetti: { colors: ['#2f9e44', '#9be15d', '#ffd43b', '#ff922b'], chars: ['🦖', '🌿'], charRatio: 0.2 },
  }),
  b('vintage-paper', 'Vintage Paper', 'Giấy kraft ngả vàng, tem thư và nét chữ xưa nhẹ nhàng.', ['#ead9b8', '#8a5a2b', '#f8efd9'], 'envelope', {
    sample: 'Thư Mừng Sinh Nhật', decor: ['📜', '🕰️', '🖋️'],
    ambient: { chars: ['📜', '🖋️', '🕰️', '🍂'], count: 10, motion: 'drift' }, confetti: { colors: ['#8a5a2b', '#c9a66b', '#f3e2bd', '#b5532f'], chars: [], charRatio: 0 },
  }),
  b('rose-champagne', 'Rose Champagne', 'Hồng vàng champagne óng ánh, ly cụng và bong bóng li ti.', ['#f7d9cf', '#b76e79', '#fff3ee'], 'gift', {
    sample: 'Cạn Ly Mừng Tuổi Mới', decor: ['🥂', '✨', '🍾'],
    ambient: { chars: ['🥂', '✨', '🫧', '🍾'], count: 16, motion: 'rise' }, confetti: { colors: ['#b76e79', '#f4c7b8', '#e8c27a', '#ffffff'], chars: ['✨'], charRatio: 0.2 },
  }),
  b('unicorn-dream', 'Unicorn Dream', 'Kỳ lân và cầu vồng pastel, lung linh như giấc mơ.', ['#ffc8f0', '#9b7bff', '#c9f4ff'], 'gift', {
    sample: 'Giấc Mơ Kỳ Diệu', decor: ['🦄', '🌈', '⭐'],
    ambient: { chars: ['🦄', '🌈', '⭐', '☁️', '💖'], count: 14, motion: 'drift' }, confetti: { colors: ['#ff8fd8', '#9b7bff', '#7de3ff', '#ffe27a', '#8cf2b0'], chars: ['🦄', '🌈'], charRatio: 0.2 },
  }),
  b('honey-bee', 'Honey Bee', 'Vàng mật ong ấm áp, ong nhỏ và hoa hướng dương.', ['#ffe48a', '#e09a00', '#fff9e0'], 'envelope', {
    sample: 'Ngọt Như Mật Ong', decor: ['🐝', '🌻', '🍯'],
    ambient: { chars: ['🐝', '🌻', '🍯', '🌼'], count: 12, motion: 'drift' }, confetti: { colors: ['#e09a00', '#ffd43b', '#ffffff', '#5c3b00'], chars: ['🐝', '🌻'], charRatio: 0.2 },
  }),
  b('paper-minimal', 'Paper Minimal', 'Trắng ngà tối giản, nét đen thanh lịch và chấm màu tinh tế.', ['#f6f4ef', '#1f1f1f', '#ffffff'], 'envelope', {
    sample: 'Sinh Nhật Vui', decor: ['', '', '✦'],
    ambient: { chars: ['✦', '·', '○', '✧'], count: 12, motion: 'drift' }, confetti: { colors: ['#1f1f1f', '#ff5a36', '#ffd166', '#6bb7ff'], chars: [], charRatio: 0 },
  }),
  b('pizza-party', 'Pizza Party', 'Đỏ cà chua và vàng phô mai, bữa tiệc vui nhộn cho hội bạn.', ['#ffd45c', '#d9381e', '#fff3c4'], 'gift', {
    sample: 'Tiệc Sinh Nhật Nóng Hổi', decor: ['🍕', '🧀', '🍅'],
    ambient: { chars: ['🍕', '🧀', '🍅', '🍟', '🥤'], count: 14, motion: 'fall' }, confetti: { colors: ['#d9381e', '#ffd45c', '#5aa02c', '#ffffff'], chars: ['🍕'], charRatio: 0.2 },
  }),
  b('winter-frost', 'Winter Frost', 'Xanh băng và bông tuyết, hợp sinh nhật mùa đông se lạnh.', ['#dff1ff', '#4a8fd1', '#f6fbff'], 'envelope', {
    sample: 'Sinh Nhật Mùa Đông', decor: ['❄️', '⛄', '✨'],
    ambient: { chars: ['❄️', '❅', '❆', '✨'], count: 22, motion: 'fall' }, confetti: { colors: ['#4a8fd1', '#bfe3ff', '#ffffff', '#c4b5fd'], chars: ['❄️'], charRatio: 0.2 },
  }),
].map((t) => ({ group: 'birthday', sample: 'Happy Birthday', reducedMotion: { staticAmbient: true }, seal: '🎂', ...t }));

const NONE = null;
const rm = { staticAmbient: true };
const g = (group, id, name, description, colors, intro, extra) => ({
  id, name, description, colors, intro, group, reducedMotion: rm, seal: '♥', ...extra,
});
const amb = (chars, count, motion) => ({ chars, count, motion });
const cf = (colors, chars = [], charRatio = 0) => ({ colors, chars, charRatio });

const GREETING_THEMES = [
  // ---- Tết & năm mới ----
  g('tet', 'tet-traditional', 'Traditional Tet', 'Đỏ và vàng truyền thống, hoa mai, hoa đào và lì xì.', ['#b3122a', '#f5c542', '#fff3d6'], 'envelope', {
    seal: '❀', sample: 'Chúc Mừng Năm Mới', decor: ['🏮', '🌸', '🌼'],
    ambient: amb(['🌼', '🌸', '🌼', '✨'], 16, 'fall'), confetti: cf(['#d4202f', '#f5c542', '#fff3d6'], ['🌼', '🌸'], 0.35),
  }),
  g('tet', 'golden-prosperity', 'Golden Prosperity', 'Vàng kim sang trọng, ánh sáng lấp lánh của sự thịnh vượng.', ['#1a1206', '#e8b923', '#fff1b8'], 'gift', {
    sample: 'Vạn Sự Như Ý', seal: '✦', decor: ['✨', '✨', '✦'],
    ambient: amb(['✦', '✧', '✨', '·'], 26, 'twinkle'), confetti: cf(['#e8b923', '#fff1b8', '#c99a12', '#fff'], [], 0),
  }),
  g('tet', 'spring-blossom', 'Spring Blossom', 'Hoa xuân pastel, cánh hoa nhẹ nhàng bay trong gió.', ['#ffd9e4', '#8fcf9d', '#fffaf3'], 'envelope', {
    sample: 'Xuân An Khang', seal: '❀', decor: ['🌸', '🌿', '🌸'],
    ambient: amb(['🌸', '🌷', '🍃', '🌼'], 18, 'fall'), confetti: cf(['#ffb3c6', '#fff3b0', '#a8dba8', '#fff'], ['🌸', '🍃'], 0.5),
  }),
  g('tet', 'modern-lunar', 'Modern Lunar New Year', 'Tết tối giản, hiện đại với mảng đỏ và nhiều khoảng trắng.', ['#fbf7f2', '#c8202f', '#2a1a1a'], 'gift', {
    sample: 'Chúc Mừng Năm Mới', seal: '❀', decor: ['🌼', '', '🌼'],
    ambient: amb(['·', '✦'], 8, 'drift'), confetti: cf(['#c8202f', '#2a1a1a', '#e8d9c8'], [], 0),
  }),

  // ---- Ngày dành cho phụ nữ ----
  g('women', 'elegant-pink', 'Elegant Pink', 'Hồng thanh lịch, nhẹ nhàng và trân trọng.', ['#ffc9da', '#c2185b', '#fff5f8'], 'envelope', {
    sample: 'Gửi Người Phụ Nữ Tuyệt Vời', decor: ['🌸', '🌷', '🌸'],
    ambient: amb(['🌸', '💗', '✨'], 14, 'rise'), confetti: cf(['#ff9fbd', '#ffd1e0', '#c2185b', '#fff'], ['🌸', '💗'], 0.3),
  }),
  g('women', 'floral-garden', 'Floral Garden', 'Khu vườn hoa xanh mát, tươi tắn và dịu dàng.', ['#d8efd2', '#3f7d4e', '#fff0f4'], 'envelope', {
    sample: 'Hoa Tặng Người Thương', seal: '❀', decor: ['🌷', '🌿', '🌼'],
    ambient: amb(['🌷', '🌿', '🌼', '🌸'], 16, 'fall'), confetti: cf(['#8fc58a', '#ffb3c6', '#fff3b0', '#3f7d4e'], ['🌸', '🍃'], 0.5),
  }),
  g('women', 'soft-lavender', 'Soft Lavender', 'Tím lavender mềm mại, mơ màng như buổi chiều êm.', ['#e3d8ff', '#7e57c2', '#faf7ff'], 'envelope', {
    sample: 'Dịu Dàng Như Hoa', decor: ['💜', '🌸', '💜'],
    ambient: amb(['💜', '🌸', '✨', '☁️'], 12, 'drift'), confetti: cf(['#c9b6ff', '#e8defa', '#7e57c2', '#fff'], ['💜'], 0.2),
  }),
  g('women', 'blooming-flowers', 'Blooming Flowers', 'Bó hoa rực rỡ, tràn đầy sức sống.', ['#ffb199', '#e8456b', '#fff4e6'], 'gift', {
    sample: 'Rạng Rỡ Như Hoa', decor: ['🌺', '🌻', '💐'],
    ambient: amb(['🌺', '🌻', '🌷', '🌹'], 14, 'rise'), confetti: cf(['#ff6f91', '#ffb199', '#ffd166', '#fff'], ['🌺', '🌷'], 0.4),
  }),
  g('women', 'minimalist-appreciation', 'Minimalist Appreciation', 'Tối giản tinh tế, lời cảm ơn chân thành.', ['#faf6f4', '#d98a99', '#3a2e30'], 'envelope', {
    sample: 'Trân Trọng Bạn', seal: '✦', decor: ['', '', '✦'],
    ambient: amb(['·', '✦'], 8, 'twinkle'), confetti: NONE,
  }),

  // ---- Tình yêu & tình bạn ----
  g('love', 'romantic-rose', 'Romantic Rose', 'Hoa hồng đỏ thắm và những trái tim lãng mạn.', ['#7a0f2b', '#e0285a', '#ffe3ea'], 'envelope', {
    sample: 'Yêu Em / Yêu Anh', decor: ['🌹', '🌹', '❤️'],
    ambient: amb(['🌹', '❤️', '✨', '💗'], 16, 'rise'), confetti: cf(['#e0285a', '#ff7a9c', '#ffd1dc', '#fff'], ['❤️', '🌹'], 0.4),
  }),
  g('love', 'love-letter', 'Love Letter', 'Lá thư tình trên giấy cổ điển, nét chữ viết tay.', ['#f4e4c8', '#a4343a', '#5b3a29'], 'envelope', {
    sample: 'Thư Tình', decor: ['💌', '🕯️', '💌'],
    ambient: amb(['💌', '♥', '✉️'], 10, 'drift'), confetti: cf(['#a4343a', '#e8c9a0', '#fff'], ['♥'], 0.3),
  }),
  g('love', 'pastel-hearts', 'Pastel Hearts', 'Trái tim pastel ngọt ngào và đáng yêu.', ['#ffd1e8', '#a5c8ff', '#fff'], 'gift', {
    sample: 'Thương Thương', decor: ['💗', '💙', '💖'],
    ambient: amb(['💗', '💙', '💜', '💛'], 16, 'rise'), confetti: cf(['#ff9fc9', '#a5c8ff', '#d9c4ff', '#fff3a8'], ['💗', '💙'], 0.4),
  }),
  g('love', 'dreamy-night', 'Dreamy Night', 'Bầu trời đêm mơ màng với trăng và sao.', ['#1b1646', '#8a7cff', '#ffd6f0'], 'gift', {
    sample: 'Đêm Mộng Mơ', decor: ['🌙', '⭐', '✨'],
    ambient: amb(['⭐', '🌙', '✨', '💫'], 24, 'twinkle'), confetti: cf(['#c4b5fd', '#f0abfc', '#fde68a', '#fff'], ['⭐', '💫'], 0.35),
  }),
  g('love', 'friendship-memories', 'Friendship Memories', 'Ấm áp như những tấm ảnh kỷ niệm của hai đứa.', ['#ffe8c2', '#e8923a', '#fff8ec'], 'gift', {
    sample: 'Bạn Bè Mãi Mãi', seal: '★', decor: ['📸', '🌟', '💛'],
    ambient: amb(['💛', '🌟', '📸', '☀️'], 12, 'drift'), confetti: cf(['#ffb347', '#ffd166', '#7bd3c4', '#fff'], ['🌟', '💛'], 0.3),
  }),

  // ---- Ngày lễ Việt Nam (trang trọng, không confetti) ----
  g('vietnam', 'vietnamese-heritage', 'Vietnamese Heritage', 'Đỏ trầm và vàng đồng, đậm bản sắc văn hóa Việt.', ['#8f1d21', '#d9a441', '#fdf3dc'], 'envelope', {
    seal: '★', sample: 'Tự Hào Việt Nam', decor: ['', '', '★'],
    ambient: amb(['✦', '·', '🌾'], 10, 'drift'), confetti: NONE,
  }),
  g('vietnam', 'gratitude-respect', 'Gratitude & Respect', 'Xanh navy và kem ấm, lời tri ân đầy kính trọng.', ['#1f2a44', '#c9a76a', '#f7f0e2'], 'envelope', {
    seal: '✦', sample: 'Tri Ân Và Kính Trọng', decor: ['', '', '✦'],
    ambient: amb(['·', '✦'], 8, 'drift'), confetti: NONE,
  }),
  g('vietnam', 'professional-appreciation', 'Professional Appreciation', 'Xanh ngọc điềm tĩnh, ghi nhận những người làm nghề.', ['#0f4c5c', '#5fb8a8', '#f1faf8'], 'envelope', {
    seal: '✦', sample: 'Tôn Vinh Nghề Nghiệp', decor: ['', '', '✦'],
    ambient: amb(['✦', '·'], 8, 'drift'), confetti: NONE,
  }),
  g('vietnam', 'education-knowledge', 'Education & Knowledge', 'Giấy sách và xanh mực, tri thức và biết ơn.', ['#243b6b', '#e0b84c', '#f8f3e6'], 'envelope', {
    seal: '✎', sample: 'Tôn Sư Trọng Đạo', decor: ['📚', '🎓', '✎'],
    ambient: amb(['✦', '📖', '✎'], 10, 'drift'), confetti: NONE,
  }),
  // ---- Nhà giáo 20/11 ----
  g('vietnam', 'chalkboard-class', 'Chalkboard Class', 'Bảng xanh rêu và nét phấn vàng, gợi nhớ những giờ học năm xưa.', ['#2f5d4a', '#f4d35e', '#12261d'], 'envelope', {
    seal: '✎', sample: 'Cảm Ơn Thầy Cô', decor: ['✏️', '🍎', '📏'],
    ambient: amb(['✏️', '📏', '✦', '·'], 10, 'drift'), confetti: NONE,
  }),
  g('vietnam', 'daisy-gratitude', 'Daisy Gratitude', 'Cúc họa mi trắng trên nền xanh lá nhạt, bó hoa tặng thầy cô.', ['#ffffff', '#2f7d4f', '#d6ecd0'], 'envelope', {
    seal: '❀', sample: 'Gửi Thầy Cô Yêu Quý', decor: ['🌼', '🌿', '🌼'],
    ambient: amb(['🌼', '🌿', '🍃', '✦'], 10, 'drift'), confetti: NONE,
  }),
  g('vietnam', 'ink-calligraphy', 'Ink Calligraphy', 'Giấy dó ngả vàng, mực đen và ấn đỏ, đậm chất thư pháp.', ['#fbf6ea', '#b3202a', '#efe3c8'], 'envelope', {
    seal: '✦', sample: 'Nhất Tự Vi Sư', decor: ['🖌️', '📜', '🖋️'],
    ambient: amb(['🖋️', '✦', '·'], 8, 'drift'), confetti: NONE,
  }),
  g('vietnam', 'riverside-ferry', 'Riverside Ferry', 'Bình minh cam đào trên dòng sông xanh ngọc, chuyến đò của người thầy.', ['#ffe9d0', '#c45a26', '#bfe4e6'], 'envelope', {
    seal: '✦', sample: 'Người Lái Đò Thầm Lặng', decor: ['🛶', '🌾', '☀️'],
    ambient: amb(['🌾', '🛶', '☁️', '✦'], 10, 'drift'), confetti: NONE,
  }),
  g('vietnam', 'sunflower-thanks', 'Sunflower Thanks', 'Vàng hướng dương ấm áp, luôn hướng về thầy cô với lòng biết ơn.', ['#fff6c9', '#7a4e0c', '#f6c445'], 'envelope', {
    seal: '❀', sample: 'Hướng Về Thầy Cô', decor: ['🌻', '🌿', '🌻'],
    ambient: amb(['🌻', '🍃', '✦', '·'], 10, 'drift'), confetti: NONE,
  }),

  // ---- Lễ hội quốc tế ----
  g('intl', 'starlight-tree', 'Starlight Tree 3D', 'Cây thông 3D bằng hạt sáng xoay tròn, tên người nhận quấn quanh cây như dải đèn.', ['#0b1030', '#ffd56b', '#ff8fc8'], 'gift', {
    sample: 'Merry Christmas', decor: ['', '', '❄'],
    scene: { kind: 'tree', colors: ['#4dffb5', '#ffd56b', '#ff8fc8', '#ffffff'], text: '#fff4c8', glow: '#ffcf5a' },
    // Không confetti: hạt sáng bay vào thành cây đã là màn "bùng nổ", confetti sẽ che cây đúng lúc nó đang hình thành.
    ambient: amb(['✦', '·', '✧'], 18, 'twinkle'), confetti: NONE,
  }),
  g('intl', 'christmas-wonderland', 'Christmas Wonderland', 'Tuyết rơi, cây thông và ánh đèn lấp lánh.', ['#0f5132', '#c0392b', '#fff3d6'], 'gift', {
    sample: 'Merry Christmas', decor: ['🎄', '🎁', '⭐'],
    ambient: amb(['❄️', '✨', '⭐', '🎄'], 22, 'fall'), confetti: cf(['#c0392b', '#2e8b57', '#f5c542', '#fff'], ['❄️', '⭐'], 0.3),
  }),
  g('intl', 'snowy-night', 'Snowy Night', 'Đêm đông xanh thẳm, tuyết trắng yên bình.', ['#0b1f3f', '#9ad1ff', '#f1f8ff'], 'gift', {
    sample: 'Đêm Đông Ấm Áp', decor: ['☃️', '🌲', '❄️'],
    ambient: amb(['❄️', '❅', '✦'], 26, 'fall'), confetti: cf(['#9ad1ff', '#dff1ff', '#fff'], ['❄️'], 0.5),
  }),
  g('intl', 'halloween-magic', 'Halloween Magic', 'Tím và cam huyền bí, bí ngô cùng dơi bay.', ['#2a1245', '#ff7a18', '#ffe3b3'], 'gift', {
    sample: 'Happy Halloween', decor: ['🎃', '🦇', '👻'],
    ambient: amb(['🎃', '🦇', '👻', '✨'], 14, 'drift'), confetti: cf(['#ff7a18', '#8a3ffc', '#ffd166'], ['🎃', '🦇'], 0.3),
  }),
  g('intl', 'earth-nature', 'Earth & Nature', 'Xanh lá và xanh biển, thiên nhiên trong lành.', ['#d7f0dd', '#2e7d5b', '#e6f4ff'], 'envelope', {
    seal: '♻', sample: 'Hành Tinh Xanh', decor: ['🌍', '🌱', '🦋'],
    ambient: amb(['🍃', '🌿', '🌍', '🦋'], 14, 'drift'), confetti: cf(['#6cc08b', '#4aa3df', '#fff3b0'], ['🍃'], 0.4),
  }),
  g('intl', 'colorful-celebration', 'Colorful Celebration', 'Rực rỡ sắc màu, bóng bay và pháo giấy.', ['#ffd23f', '#ff3d81', '#2ec4ff'], 'gift', {
    sample: 'Cùng Ăn Mừng', decor: ['🎈', '🎉', '🎊'],
    ambient: amb(['🎈', '🎉', '🎊', '⭐'], 14, 'rise'), confetti: cf(['#ff3d81', '#ffd23f', '#2ec4ff', '#7bd957', '#a36bff'], ['🎉', '⭐'], 0.12),
  }),
  g('intl', 'cozy-autumn', 'Cozy Autumn', 'Lá thu vàng cam, ấm áp như tách trà chiều.', ['#f4c78a', '#b3541e', '#fff1dd'], 'envelope', {
    seal: '🍁', sample: 'Mùa Thu Ấm Áp', decor: ['🍁', '🍂', '🍂'],
    ambient: amb(['🍂', '🍁', '🍃', '🌰'], 16, 'fall'), confetti: cf(['#e8923a', '#b3541e', '#f4c78a', '#fff'], ['🍂', '🍁'], 0.5),
  }),

  // ---- Theme tổng quát (dịp cá nhân hóa, gia đình) ----
  g('general', 'classic-elegance', 'Classic Elegance', 'Kem ngà và xanh đêm, cổ điển và lịch lãm.', ['#f7f1e6', '#1f2a44', '#b8902b'], 'envelope', {
    seal: '✦', sample: 'Lời Chúc Gửi Bạn', decor: ['', '', '✦'],
    ambient: amb(['✦', '·'], 10, 'twinkle'), confetti: cf(['#b8902b', '#1f2a44', '#f1e3bd'], [], 0),
  }),
  g('general', 'sunny-bright', 'Sunny Bright', 'Vàng cam tươi sáng, tràn đầy năng lượng.', ['#ffe27a', '#ff8a3d', '#fffbe6'], 'gift', {
    sample: 'Chúc Mừng Bạn', decor: ['☀️', '🌼', '⭐'],
    ambient: amb(['☀️', '🌼', '⭐', '✨'], 14, 'rise'), confetti: cf(['#ff8a3d', '#ffd23f', '#fff', '#ff5d73'], ['⭐'], 0.15),
  }),
  g('general', 'calm-sky', 'Calm Sky', 'Xanh da trời và mây trắng, nhẹ nhõm và bình yên.', ['#cfe8ff', '#4a90d9', '#f6fbff'], 'envelope', {
    sample: 'Bình An Nhé', decor: ['☁️', '🕊️', '☁️'],
    ambient: amb(['☁️', '✨', '🕊️'], 10, 'drift'), confetti: cf(['#4a90d9', '#cfe8ff', '#fff'], ['☁️'], 0.15),
  }),
  g('general', 'family-warmth', 'Family Warmth', 'Cam đào ấm áp như bữa cơm gia đình.', ['#ffd9bf', '#d9693a', '#fff6ec'], 'envelope', {
    sample: 'Yêu Thương Gia Đình', decor: ['🏡', '🌻', '💛'],
    ambient: amb(['💛', '🌻', '✨', '🍃'], 12, 'drift'), confetti: cf(['#ff9f6b', '#ffd166', '#ffb3c6', '#fff'], ['💛', '🌻'], 0.3),
  }),
  g('general', 'fresh-mint', 'Fresh Mint', 'Xanh bạc hà thanh mát, nhẹ nhàng và chân thành.', ['#cdf2e4', '#2f9e82', '#f4fffb'], 'gift', {
    sample: 'Gửi Đến Bạn', decor: ['🌱', '🍃', '✨'],
    ambient: amb(['🍃', '🌱', '✨'], 12, 'fall'), confetti: cf(['#2f9e82', '#a7ecd5', '#fff'], ['🍃'], 0.3),
  }),
];

// Theme tự sinh (themes-auto.js): `occasionId` chỉ để gắn vào dịp trong occasions.js, không thuộc cấu hình theme.
const AUTO_GREETING_THEMES = AUTO_THEMES.map(({ occasionId, ...t }) => ({ reducedMotion: rm, ...t }));

export const THEMES = [...BIRTHDAY_THEMES, ...GREETING_THEMES, ...AUTO_GREETING_THEMES];
export const BIRTHDAY_THEME_IDS = BIRTHDAY_THEMES.map((t) => t.id);

export const THEME_GROUPS = Object.freeze({
  birthday: 'Sinh nhật',
  tet: 'Tết & năm mới',
  women: 'Ngày của phụ nữ',
  love: 'Tình yêu & tình bạn',
  vietnam: 'Ngày lễ Việt Nam',
  intl: 'Lễ hội quốc tế',
  general: 'Tổng quát',
});

export const DEFAULT_THEME = BIRTHDAY_THEMES[0].id;
export const THEME_IDS = THEMES.map((t) => t.id);

export const isThemeId = (id) => THEME_IDS.includes(id);
export const getTheme = (id) => THEMES.find((t) => t.id === id) ?? THEMES[0];
export const themesByGroup = (group) => THEMES.filter((t) => t.group === group);
