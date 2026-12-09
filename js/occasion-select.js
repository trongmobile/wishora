/** Đổ danh sách dịp (nhóm theo danh mục, kèm ngày/đếm ngược) vào một <select>. Dùng chung cho trang tạo thiệp và gửi hàng loạt. */
import { CATEGORIES, OCCASIONS } from './data/occasions.js';
import { nextOccurrence, formatDate, countdownLabel } from './calendar.js';

export function fillOccasionSelect(select) {
  for (const [cat, label] of Object.entries(CATEGORIES)) {
    const items = OCCASIONS.filter((o) => o.enabled && o.category === cat);
    if (!items.length) continue;
    const group = document.createElement('optgroup');
    group.label = label;
    items.forEach((o) => {
      const opt = new Option(o.name, o.id);
      const next = nextOccurrence(o);
      opt.dataset.icon = o.cover.glyph;
      if (o.cover.image) opt.dataset.img = o.cover.image;
      opt.dataset.theme = o.cover.theme;
      opt.dataset.sub = next ? `${formatDate(next.date).split(', ')[1]} · ${countdownLabel(next.days)}` : o.dateType === 'none' ? 'Gửi bất cứ lúc nào' : 'Chưa có dữ liệu ngày';
      group.append(opt);
    });
    select.append(group);
  }
}
