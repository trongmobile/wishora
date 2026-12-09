/**
 * Lưới chọn theme (radiogroup, mũi tên di chuyển) dùng chung cho trang tạo thiệp và gửi hàng loạt.
 * `setThemes` dựng lại các thẻ (không chọn gì, không gọi onChange); `select` chọn một theme rồi gọi onChange(id).
 */
export function createThemePicker(grid, { onChange = () => {} } = {}) {
  let cards = [];
  let value = '';

  function build(t) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'theme-card';
    btn.setAttribute('role', 'radio');
    btn.dataset.id = t.id;

    const mini = document.createElement('div');
    mini.className = 'theme-mini';
    mini.dataset.theme = t.id;
    mini.setAttribute('aria-hidden', 'true');
    const sample = document.createElement('span');
    sample.className = 'mini-title';
    sample.textContent = t.sample;
    mini.append(sample);

    const meta = document.createElement('div');
    meta.className = 'theme-meta';
    const title = document.createElement('strong');
    title.textContent = t.name;
    const dots = document.createElement('span');
    dots.className = 'dots';
    t.colors.forEach((c) => {
      const d = document.createElement('i');
      d.style.background = c;
      dots.append(d);
    });
    const desc = document.createElement('small');
    desc.textContent = t.description;
    const head = document.createElement('div');
    head.className = 'theme-head';
    head.append(title, dots);
    meta.append(head, desc);

    btn.append(mini, meta);
    btn.addEventListener('click', () => select(t.id));
    return btn;
  }

  function setThemes(themes) {
    grid.replaceChildren();
    cards = themes.map((t) => {
      const btn = build(t);
      grid.append(btn);
      return btn;
    });
  }

  function select(id, { focus = false } = {}) {
    value = id;
    cards.forEach((c) => {
      const on = c.dataset.id === id;
      c.setAttribute('aria-checked', String(on));
      c.tabIndex = on ? 0 : -1;
      if (on && focus) c.focus();
    });
    onChange(id);
  }

  grid.addEventListener('keydown', (e) => {
    const list = cards.map((c) => c.dataset.id);
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step || !list.length) return;
    e.preventDefault();
    select(list[(list.indexOf(value) + step + list.length) % list.length], { focus: true });
  });

  return { setThemes, select, get value() { return value; } };
}
