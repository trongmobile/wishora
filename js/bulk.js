/**
 * Trang gửi hàng loạt (?page=bulk): chọn dịp → viết mẫu có {tên} → dán danh sách tên → nhận mỗi người một liên kết thiệp riêng.
 * Chạy hoàn toàn trong trình duyệt (danh sách tên không rời khỏi máy). Phần tính toán nằm ở bulk-lib.js.
 */
import { getOccasion, themesFor, defaultThemeFor, suggestionsFor, upcoming } from './occasion-engine.js';
import { LIMITS, validateCard } from './url-state.js';
import { mountCard } from './greeting.js';
import { enhanceSelect } from './dropdown.js';
import { fillOccasionSelect } from './occasion-select.js';
import { createThemePicker } from './theme-picker.js';
import { loadSender, saveSender } from './sender.js';
import { copyText } from './clipboard.js';
import { showToast } from './toast.js';
import { track } from './analytics.js';
import { BULK_MAX, parseNames, fillTemplate, hasPlaceholder, buildBulk, toTsv, linksOnly, toCsv } from './bulk-lib.js';

const $ = (sel) => document.querySelector(sel);
const fmt = (n) => n.toLocaleString('vi-VN');
const SAMPLE_NAME = 'Minh Anh';

export function initBulk() {
  const form = $('#bulk-form');
  const occSelect = $('#bulk-occasion');
  const tplInput = $('#bulk-template');
  const tplCount = $('#bulk-template-count');
  const namesInput = $('#bulk-names');
  const namesCount = $('#bulk-names-count');
  const fromInput = $('#bulk-from');
  const titleInput = $('#bulk-card-title');
  const optAnim = $('#bulk-opt-anim');
  const optSfx = $('#bulk-opt-sfx');
  const suggestBox = $('#bulk-suggest-box');
  const suggestList = $('#bulk-suggest-list');
  const result = $('#bulk-result');
  const list = $('#bulk-list');

  let occasion = upcoming(1)[0]?.occasion ?? getOccasion('birthday');
  let theme = defaultThemeFor(occasion);
  let previewName = '';
  let last = null; // kết quả lần tạo gần nhất: { rows, occasion }

  fillOccasionSelect(occSelect);
  enhanceSelect(occSelect, { searchPlaceholder: 'Tìm dịp… (có dấu hoặc không dấu)' });
  fromInput.value = loadSender();

  // ---------- Xem trước: người đầu tiên trong danh sách (hoặc tên mẫu) ----------
  const preview = mountCard($('#bulk-preview-host'), { name: '', message: '', theme, occasion: occasion.id }, { hideMakeOwn: true, sound: false });
  const firstName = () => parseNames(namesInput.value).names[0] ?? SAMPLE_NAME;
  function syncPreview() {
    const name = previewName || firstName();
    preview.update({ occasion: occasion.id, name, message: fillTemplate(tplInput.value, name), theme, title: titleInput.value, from: fromInput.value });
    $('#bulk-preview-who').textContent = name;
  }
  const stageToggle = $('#bulk-stage-toggle');
  stageToggle.addEventListener('click', () => {
    if (preview.phase === 'reveal') {
      preview.showIntro();
      stageToggle.textContent = 'Xem màn hình chúc mừng →';
    } else {
      preview.showReveal();
      stageToggle.textContent = '← Về màn hình mở đầu';
    }
  });
  preview.el.querySelector('.btn-open').addEventListener('click', () => {
    stageToggle.textContent = '← Về màn hình mở đầu';
  });

  // ---------- Theme ----------
  const picker = createThemePicker($('#bulk-theme-grid'), {
    onChange: (id) => {
      theme = id;
      syncPreview();
      hideResult();
    },
  });

  // ---------- Lời chúc gợi ý (chỉ là điểm xuất phát, người dùng tự thêm {tên}) ----------
  function renderSuggestions() {
    const items = suggestionsFor(occasion, '');
    suggestBox.hidden = items.length === 0;
    suggestList.replaceChildren();
    for (const text of items) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'suggest-item';
      b.textContent = text;
      b.addEventListener('click', () => {
        tplInput.value = text.slice(0, LIMITS.message);
        tplInput.dispatchEvent(new Event('input', { bubbles: true }));
        tplInput.focus();
        showToast('Đã lấy làm mẫu — nhấn “Chèn {tên}” để gọi đúng tên từng người.');
      });
      suggestList.append(b);
    }
  }

  function setOccasion(id) {
    occasion = getOccasion(id) ?? occasion;
    occSelect.value = occasion.id;
    if (!occasion.themeIds.includes(theme)) theme = defaultThemeFor(occasion);
    picker.setThemes(themesFor(occasion));
    renderSuggestions();
    picker.select(theme);
  }
  occSelect.addEventListener('change', () => setOccasion(occSelect.value));

  // ---------- Ô nhập ----------
  const errorOf = { template: $('#bulk-template-error'), names: $('#bulk-names-error'), from: $('#bulk-from-error') };
  const inputOf = { template: tplInput, names: namesInput, from: fromInput };
  function setError(field, text = '') {
    errorOf[field].textContent = text;
    inputOf[field].toggleAttribute('aria-invalid', Boolean(text));
  }

  function updateCounts() {
    tplCount.textContent = `${fmt(tplInput.value.length)} / ${fmt(LIMITS.message)}`;
    tplCount.classList.toggle('is-near', tplInput.value.length > LIMITS.message * 0.9);
    const { names, duplicates } = parseNames(namesInput.value);
    let text = names.length ? `${fmt(names.length)} người` : '';
    if (names.length > BULK_MAX) text += ` · chỉ lấy ${fmt(BULK_MAX)} người đầu tiên`;
    else if (duplicates) text += ` · ${fmt(duplicates)} tên trùng (cùng một liên kết)`;
    namesCount.textContent = text;
    namesCount.classList.toggle('is-near', names.length > BULK_MAX);
  }

  tplInput.addEventListener('input', () => { setError('template'); updateCounts(); syncPreview(); hideResult(); });
  namesInput.addEventListener('input', () => { previewName = ''; setError('names'); updateCounts(); syncPreview(); hideResult(); });
  fromInput.addEventListener('input', () => { setError('from'); saveSender(fromInput.value); syncPreview(); hideResult(); });
  titleInput.addEventListener('input', () => { syncPreview(); hideResult(); });
  optAnim.addEventListener('change', () => { preview.setAnimations(optAnim.checked); hideResult(); });
  optSfx.addEventListener('change', hideResult);

  $('#bulk-insert').addEventListener('click', () => {
    const [start, end] = [tplInput.selectionStart ?? tplInput.value.length, tplInput.selectionEnd ?? tplInput.value.length];
    tplInput.setRangeText('{tên}', start, end, 'end');
    tplInput.focus();
    tplInput.dispatchEvent(new Event('input', { bubbles: true }));
  });

  // ---------- Tạo danh sách ----------
  function hideResult() {
    result.hidden = true;
  }

  function validate() {
    const { names } = parseNames(namesInput.value);
    const { errors } = validateCard({ occasion: occasion.id, name: SAMPLE_NAME, message: tplInput.value || '-', theme, title: titleInput.value, from: fromInput.value });
    const found = {
      template: tplInput.value.trim() ? errors.message ?? '' : 'Hãy viết mẫu lời chúc nhé.',
      names: names.length ? '' : 'Hãy dán ít nhất một tên (mỗi dòng một người).',
      from: errors.from ?? '',
    };
    for (const [field, text] of Object.entries(found)) setError(field, text);
    const first = Object.keys(found).find((f) => found[f]);
    if (first) inputOf[first].focus();
    return first ? null : names;
  }

  function summaryText({ out, names, duplicates, template }) {
    const notes = [];
    if (names.length > BULK_MAX) notes.push(`Danh sách có ${fmt(names.length)} tên, mỗi lần chỉ tạo ${fmt(BULK_MAX)} người đầu tiên — hãy tạo tiếp phần còn lại.`);
    if (out.failed) notes.push(`${fmt(out.failed)} dòng không tạo được (ghi rõ lý do ở từng dòng).`);
    if (out.long) notes.push(`${fmt(out.long)} liên kết khá dài, một số ứng dụng chat có thể cắt ngắn — hãy rút gọn mẫu lời chúc nếu gặp sự cố.`);
    if (duplicates) notes.push(`${fmt(duplicates)} tên trùng nhau sẽ nhận cùng một liên kết.`);
    if (!hasPlaceholder(template)) notes.push('Mẫu chưa có {tên} nên mọi người nhận cùng một lời chúc (tên từng người vẫn hiện trên đầu thiệp).');
    return notes;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const names = validate();
    if (!names) return;
    track('bulk-generate', occasion.id);
    const { duplicates } = parseNames(namesInput.value);
    const input = {
      template: tplInput.value,
      names,
      occasion: occasion.id,
      theme,
      title: titleInput.value,
      from: fromInput.value,
      anim: optAnim.checked,
      sound: optSfx.checked,
    };
    const out = buildBulk(input);
    last = { rows: out.rows, occasion };
    renderResult(out, summaryText({ out, names, duplicates, template: tplInput.value }));
    result.hidden = false;
    result.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  function renderResult(out, notes) {
    $('#bulk-ok').textContent = fmt(out.ok);
    const sum = $('#bulk-summary');
    sum.replaceChildren(...notes.map((n) => Object.assign(document.createElement('li'), { textContent: n })));
    sum.hidden = notes.length === 0;
    $('#bulk-actions').hidden = out.ok === 0;
    list.replaceChildren();
    out.rows.forEach((r, i) => list.append(rowEl(r, i)));
  }

  function rowEl(r, i) {
    const li = document.createElement('li');
    li.className = 'bulk-row';
    const who = document.createElement('button');
    who.type = 'button';
    who.className = 'bulk-name';
    who.textContent = r.name;
    who.title = 'Xem thử thiệp của người này';
    who.addEventListener('click', () => {
      previewName = r.name;
      syncPreview();
      $('#bulk-preview-host').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    li.append(who);
    if (r.error) {
      const err = document.createElement('span');
      err.className = 'bulk-error';
      err.textContent = r.error;
      li.classList.add('is-error');
      li.append(err);
      return li;
    }
    const link = document.createElement('span');
    link.className = 'bulk-link';
    link.textContent = r.url;
    if (r.long) link.title = 'Liên kết khá dài';
    const actions = document.createElement('span');
    actions.className = 'bulk-row-actions';
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'btn btn-ghost btn-sm';
    copy.textContent = 'Sao chép';
    copy.setAttribute('aria-label', `Sao chép liên kết của ${r.name}`);
    copy.addEventListener('click', async () => {
      track('bulk-copy-one', last?.occasion.id);
      showToast((await copyText(r.url)) ? `Đã sao chép liên kết của ${r.name}` : 'Không thể tự sao chép — hãy nhấn Ctrl/Cmd + C.');
    });
    actions.append(copy);
    if (typeof navigator.share === 'function') {
      const share = document.createElement('button');
      share.type = 'button';
      share.className = 'btn btn-primary btn-sm';
      share.textContent = 'Gửi…';
      share.setAttribute('aria-label', `Gửi thiệp cho ${r.name}`);
      share.addEventListener('click', async () => {
        try {
          await navigator.share({ title: `Thiệp ${last.occasion.name}`, text: `Một lời chúc dành cho ${r.name} 🎁`, url: r.url });
        } catch (err) {
          if (err?.name !== 'AbortError') showToast('Không thể mở hộp thoại chia sẻ.');
        }
      });
      actions.append(share);
    }
    li.dataset.index = String(i);
    li.append(link, actions);
    return li;
  }

  async function copyAll(text, doneMessage) {
    if (!last) return;
    track('bulk-copy-all', last.occasion.id);
    showToast((await copyText(text)) ? doneMessage : 'Không thể tự sao chép — hãy dùng nút Tải CSV.');
  }
  $('#bulk-copy-all').addEventListener('click', () => copyAll(toTsv(last.rows), 'Đã sao chép tên + liên kết — dán vào Excel/Google Sheets.'));
  $('#bulk-copy-links').addEventListener('click', () => copyAll(linksOnly(last.rows), 'Đã sao chép cột liên kết — dán cạnh danh sách tên của bạn.'));
  $('#bulk-download').addEventListener('click', () => {
    if (!last) return;
    track('bulk-download', last.occasion.id);
    const blob = new Blob([toCsv(last.rows)], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `wishora-${last.occasion.id}-gui-hang-loat.csv`;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });

  updateCounts();
  setOccasion(occasion.id);
  syncPreview();

  return {
    /** Mở trang với một dịp (id không hợp lệ → giữ dịp hiện tại). */
    enter(id) {
      if (id && getOccasion(id) && id !== occasion.id) {
        setOccasion(id);
        syncPreview();
      }
    },
  };
}
