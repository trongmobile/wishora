/** Trang tạo thiệp: chọn dịp, mối quan hệ, lời chúc gợi ý, theme tương thích, live preview, tạo & chia sẻ liên kết. */
import { LIMITS, validateCard, buildCardUrl, withCampaign, cleanName } from './url-state.js';
import { mountCard } from './greeting.js';
import { getOccasion, themesFor, defaultThemeFor, suggestionsFor, relationsFor, autoWishFor } from './occasion-engine.js';
import { nextOccurrence, formatDate, countdownLabel } from './calendar.js';
import { goBack, routeHref, navigate } from './router.js';
import { exportVideo, videoFileName } from './video-export.js';
import { enhanceSelect } from './dropdown.js';
import { fillOccasionSelect } from './occasion-select.js';
import { createThemePicker } from './theme-picker.js';
import { loadSender, saveSender } from './sender.js';
import { audienceByRelation, audienceHeading } from './data/birthday-audiences.js';
import { THEME_PAGES } from './data/theme-pages.js';
import { copyText } from './clipboard.js';
import { showToast } from './toast.js';
import { track } from './analytics.js';
import * as music from './music.js';

const $ = (sel) => document.querySelector(sel);
const LONG_URL = 1800;
const fmt = (n) => n.toLocaleString('vi-VN');
const clampName = (s) => cleanName(s).slice(0, LIMITS.name);

/** Khởi tạo một lần; trả về { enter(occasionId) } để mở lại trang với dịp khác. */
export function initCreator() {
  const form = $('#card-form');
  const createTitle = $('#create-title');
  const occSelect = $('#occasion');
  const occNote = $('#occasion-note');
  const nameInput = $('#name');
  const bulkLink = $('#bulk-hint-link');
  const fromInput = $('#from');
  const titleInput = $('#title');
  const msgInput = $('#message');
  const counter = $('#msg-count');
  const grid = $('#theme-grid');
  const relChips = $('#relation-chips');
  const relField = $('#relation-field');
  const suggestList = $('#suggest-list');
  const suggestBox = $('#suggest-box');
  const suggestFor = $('#suggest-for');
  const optAnim = $('#opt-anim');
  const optSfx = $('#opt-sfx');
  const optMusic = $('#opt-music');
  const musicRow = $('#music-row');
  const result = $('#result');
  const shareUrl = $('#share-url');
  const urlNote = $('#url-note');
  const moreOptions = $('#more-options');

  let occasion = getOccasion('birthday');
  let theme = defaultThemeFor(occasion);
  let relation = '';
  let autoWish = ''; // lời chúc gợi ý đã điền sẵn vào ô lời chúc (xem autoFillWish)
  fromInput.value = loadSender();

  // ---------- Danh sách dịp (nhóm theo danh mục) ----------
  fillOccasionSelect(occSelect);

  enhanceSelect(occSelect, { searchPlaceholder: 'Tìm dịp… (có dấu hoặc không dấu)' });

  // ---------- Live preview ----------
  const getData = () => ({ occasion: occasion.id, name: nameInput.value, message: msgInput.value, theme, title: titleInput.value, from: fromInput.value });
  // Live preview không tự phát âm thanh (mỗi lần đổi theme/dịp sẽ ồn); nghe thử bằng "Xem trước thiệp" toàn màn hình.
  const preview = mountCard($('#preview-host'), { name: '', message: '', theme, occasion: occasion.id }, { hideMakeOwn: true, sound: false });
  const syncPreview = () => preview.update(getData());

  // ---------- Theme picker (chỉ theme tương thích với dịp) ----------
  const picker = createThemePicker(grid, {
    onChange: (id) => {
      theme = id;
      syncPreview();
      hideResult();
    },
  });
  const renderThemes = () => picker.setThemes(themesFor(occasion));
  const selectTheme = (id) => picker.select(id);

  // ---------- Mối quan hệ & lời chúc gợi ý ----------
  function renderRelations() {
    relChips.replaceChildren();
    const rels = relationsFor(occasion);
    relField.hidden = rels.length === 0;
    [{ id: '', label: 'Không chọn' }, ...rels].forEach((r) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.dataset.id = r.id;
      b.setAttribute('role', 'radio');
      b.textContent = r.label;
      b.addEventListener('click', () => selectRelation(r.id));
      relChips.append(b);
    });
    selectRelation(rels.some((r) => r.id === relation) ? relation : '');
  }

  function selectRelation(id) {
    relation = id;
    relChips.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-checked', String(c.dataset.id === id)));
    renderSuggestions();
  }

  function renderSuggestions() {
    const list = suggestionsFor(occasion, relation);
    suggestBox.hidden = list.length === 0;
    suggestFor.textContent = relation ? `· dành cho ${relChips.querySelector(`[data-id="${relation}"]`)?.textContent.toLowerCase()}` : '';
    suggestList.replaceChildren();
    list.forEach((text) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'suggest-item';
      b.textContent = text;
      b.addEventListener('click', () => useWish(text));
      suggestList.append(b);
    });
    autoFillWish(list);
  }

  // Điền sẵn lời chúc gợi ý đầu tiên để người dùng chỉ cần nhập tên là có thiệp hoàn chỉnh (xem trước hiện ngay).
  // Đổi dịp/mối quan hệ thì lời điền sẵn đổi theo; lời người dùng đã tự viết hoặc tự chọn thì giữ nguyên.
  function autoFillWish(list) {
    const next = autoWishFor({ current: msgInput.value, auto: autoWish, suggestions: list, max: LIMITS.message });
    if (next === null || next === msgInput.value) return;
    autoWish = next;
    msgInput.value = next;
    setError('message');
    updateCounter();
    syncPreview();
    hideResult();
  }

  function useWish(text, { scroll = false } = {}) {
    msgInput.value = text.slice(0, LIMITS.message);
    msgInput.dispatchEvent(new Event('input', { bubbles: true }));
    msgInput.focus({ preventScroll: scroll });
    if (scroll) msgInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    showToast('Đã chọn lời chúc — bạn có thể chỉnh sửa tùy ý.');
  }

  // "Dùng lời chúc này" trong khối lời chúc mẫu tĩnh của trang theo dịp (o/<dịp>/, nằm dưới form).
  document.addEventListener('click', (e) => {
    const btn = e.target.closest?.('[data-use-wish]');
    if (btn) useWish(btn.parentElement.querySelector('p').textContent, { scroll: true });
  });

  // ---------- Đổi dịp ----------
  function setOccasion(id, { syncUrl = false } = {}) {
    occasion = getOccasion(id) ?? getOccasion('birthday');
    occSelect.value = occasion.id;
    createTitle.textContent = `Tạo thiệp ${occasion.name}`;
    bulkLink.href = routeHref('bulk', { occasion: occasion.id });
    // Lời chúc mẫu tĩnh của trang o/<dịp>/ chỉ hiện khi đang tạo thiệp cho đúng dịp đó.
    for (const s of document.querySelectorAll('.occ-seo')) s.hidden = s.dataset.occasion !== occasion.id;
    titleInput.placeholder = occasion.headline;
    // Giữ tên, tiêu đề và lời chúc người dùng đã nhập; chỉ đổi theme nếu không tương thích.
    if (!occasion.themeIds.includes(theme)) theme = defaultThemeFor(occasion);
    renderThemes();
    renderRelations();
    musicRow.hidden = !occasion.music;
    if (!occasion.music && music.isOn()) music.setOn(false);

    const next = nextOccurrence(occasion);
    occNote.textContent = next
      ? `${formatDate(next.date)} · ${countdownLabel(next.days)}`
      : occasion.dateType === 'none' ? 'Dịp không có ngày cố định.' : 'Chưa có dữ liệu ngày chính xác cho dịp này.';
    selectTheme(theme);
    if (syncUrl) navigate(routeHref('create', { occasion: occasion.id }), { replace: true });
  }
  occSelect.addEventListener('change', () => setOccasion(occSelect.value, { syncUrl: true }));

  // ---------- Form ----------
  function updateCounter() {
    const n = msgInput.value.length;
    counter.textContent = `${fmt(n)} / ${fmt(LIMITS.message)}`;
    counter.classList.toggle('is-near', n > LIMITS.message * 0.9);
  }
  const fieldInput = { name: nameInput, message: msgInput, title: titleInput, from: fromInput };
  function setError(field, text) {
    $(`#${field}-error`).textContent = text ?? '';
    fieldInput[field].toggleAttribute('aria-invalid', Boolean(text));
  }

  nameInput.addEventListener('input', () => { setError('name'); syncPreview(); hideResult(); });
  titleInput.addEventListener('input', () => { setError('title'); syncPreview(); hideResult(); });
  fromInput.addEventListener('input', () => { setError('from'); saveSender(fromInput.value); syncPreview(); hideResult(); });
  msgInput.addEventListener('input', () => { setError('message'); updateCounter(); syncPreview(); hideResult(); });
  optAnim.addEventListener('change', () => { preview.setAnimations(optAnim.checked); hideResult(); });
  optSfx.addEventListener('change', hideResult);
  optMusic.addEventListener('change', () => music.setOn(optMusic.checked));
  music.subscribe((on) => (optMusic.checked = on));

  function validate() {
    const { ok, data, errors } = validateCard(getData());
    setError('name', errors.name);
    setError('message', errors.message);
    setError('title', errors.title);
    setError('from', errors.from);
    if (!ok) {
      const field = errors.name ? nameInput : errors.from ? fromInput : errors.title ? titleInput : msgInput;
      if (field === titleInput) moreOptions.open = true; // ô tiêu đề nằm trong "Tùy chỉnh thêm"
      field.focus();
    }
    return ok ? data : null;
  }

  // ---------- Xem trước toàn màn hình ----------
  const modal = $('#preview-modal');
  const modalHost = $('#modal-host');
  let modalCard = null;
  let opener = null;

  function openModal(data) {
    opener = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('modal-open');
    modalCard = mountCard(modalHost, data, { animations: optAnim.checked, sound: optSfx.checked, autofocus: false, hideMakeOwn: true });
    $('#modal-close').focus();
  }
  function closeModal() {
    if (modal.hidden) return;
    modalCard?.destroy();
    modalCard = null;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    opener?.focus?.();
  }
  $('#btn-preview').addEventListener('click', () => {
    const data = validate();
    if (data) openModal(data);
  });
  $('#modal-close').addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => e.key === 'Escape' && closeModal());

  // ---------- Kích thước & trạng thái preview ----------
  const frame = $('#preview-frame');
  document.querySelectorAll('.seg button').forEach((b) =>
    b.addEventListener('click', () => {
      frame.dataset.size = b.dataset.size;
      document.querySelectorAll('.seg button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    }),
  );
  const stageToggle = $('#btn-stage-toggle');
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
  $('#btn-back').addEventListener('click', () => goBack());

  // ---------- Tạo liên kết ----------
  function hideResult() {
    result.hidden = true;
    resetVideo();
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = validate();
    if (!data) return;
    const url = buildCardUrl({ ...data, anim: optAnim.checked, sound: optSfx.checked });
    track('create-link', occasion.id);
    shareUrl.value = url;
    $('#btn-open').href = url;
    const long = url.length > LONG_URL;
    urlNote.hidden = !long;
    urlNote.textContent = long
      ? `Liên kết khá dài (${fmt(url.length)} ký tự). Một số ứng dụng có thể cắt ngắn liên kết — hãy rút gọn lời chúc nếu bạn gặp sự cố.`
      : '';
    result.hidden = false;
    result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  // ---------- Xuất video MP4 (khổ điện thoại) ----------
  const videoBtn = $('#btn-video');
  const videoPanel = $('#video-panel');
  const videoProgress = $('#video-progress');
  const videoStatus = $('#video-status');
  const videoDone = $('#video-done');
  const videoShare = $('#video-share');
  let videoUrl = '';
  let videoFile = null;
  let videoRun = 0;

  function resetVideo() {
    videoRun++; // hủy kết quả của lần chạy đang dở (nếu có)
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    videoUrl = '';
    videoFile = null;
    videoPanel.hidden = true;
    videoDone.hidden = true;
    videoBtn.disabled = false;
  }

  videoBtn.addEventListener('click', async () => {
    const data = validate();
    if (!data) return;
    track('video-export');
    resetVideo();
    const run = videoRun;
    videoBtn.disabled = true;
    videoPanel.hidden = false;
    $('#video-progress-wrap').hidden = false;
    videoProgress.value = 0;
    videoStatus.textContent = 'Đang tạo video…';
    videoPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    try {
      const out = await exportVideo(data, {
        onProgress: (f) => {
          if (run === videoRun) {
            videoProgress.value = Math.round(f * 100);
            videoStatus.textContent = `Đang tạo video… ${Math.round(f * 100)}%`;
          }
        },
      });
      if (run !== videoRun) return;
      videoFile = new File([out.blob], videoFileName(data.occasion, data.name), { type: 'video/mp4' });
      videoUrl = URL.createObjectURL(out.blob);
      $('#video-preview').src = videoUrl;
      $('#video-download').href = videoUrl;
      $('#video-download').download = videoFile.name;
      $('#video-info').textContent = `${out.width}×${out.height} · ${Math.round(out.seconds)} giây · ${(out.bytes / 1024 / 1024).toFixed(2)} MB`;
      videoShare.hidden = !(navigator.canShare?.({ files: [videoFile] }) ?? false);
      $('#video-progress-wrap').hidden = true;
      videoDone.hidden = false;
      videoBtn.disabled = false;
    } catch (err) {
      if (run !== videoRun) return;
      console.error(err);
      videoStatus.textContent = err?.message === 'unsupported'
        ? 'Trình duyệt này chưa hỗ trợ tạo video. Hãy dùng Chrome, Edge hoặc Safari bản mới.'
        : 'Không thể tạo video trên thiết bị này. Hãy thử lại hoặc dùng Chrome, Edge hoặc Safari bản mới.';
      videoBtn.disabled = false;
    }
  });

  $('#video-download').addEventListener('click', () => track('video-download'));

  videoShare.addEventListener('click', async () => {
    if (!videoFile) return;
    track('share-video');
    try {
      await navigator.share({ files: [videoFile], title: `Thiệp ${occasion.name}`, text: `Một lời chúc dành cho ${nameInput.value.trim()} 🎁` });
    } catch (err) {
      if (err?.name !== 'AbortError') showToast('Không thể mở hộp thoại chia sẻ.');
    }
  });

  shareUrl.addEventListener('focus', () => shareUrl.select());

  $('#btn-copy').addEventListener('click', async () => {
    track('copy-link');
    if (await copyText(withCampaign(shareUrl.value, 'copy'))) showToast('Đã sao chép liên kết!');
    else {
      shareUrl.select();
      showToast('Không thể tự sao chép — hãy nhấn Ctrl/Cmd + C.');
    }
  });

  const btnShare = $('#btn-share');
  if (typeof navigator.share === 'function') {
    btnShare.hidden = false;
    btnShare.addEventListener('click', async () => {
      track('share');
      try {
        await navigator.share({
          title: `Thiệp ${occasion.name}`,
          text: `Một lời chúc dành cho ${nameInput.value.trim()} 🎁`,
          url: withCampaign(shareUrl.value, 'share'),
        });
      } catch (err) {
        if (err?.name !== 'AbortError') showToast('Không thể mở hộp thoại chia sẻ.');
      }
    });
  }

  $('#btn-edit').addEventListener('click', () => {
    hideResult();
    nameInput.focus();
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('#btn-new').addEventListener('click', () => {
    form.reset();
    optAnim.checked = true;
    optSfx.checked = true;
    preview.setAnimations(true);
    ['name', 'message', 'title', 'from'].forEach((f) => setError(f));
    fromInput.value = loadSender();
    syncPreview();
    updateCounter();
    occSelect.value = occasion.id;
    selectRelation('');
    selectTheme(defaultThemeFor(occasion));
    nameInput.focus();
  });

  updateCounter();
  setOccasion('birthday');

  return {
    /** Mở trang với một dịp (id không hợp lệ → giữ dịp hiện tại, mặc định sinh nhật). */
    enter(id, themeId, { to = '', from = '', recipient = '' } = {}) {
      if (id && getOccasion(id)) setOccasion(id);
      if (themeId && occasion.themeIds.includes(themeId)) {
        selectTheme(themeId);
        // Trang theo theme (o/cay-thong-noel-co-ten/…): giữ tiêu đề riêng của trang, Google đọc tiêu đề sau khi chạy JS.
        const themePage = THEME_PAGES.find((p) => p.occasion === occasion.id && p.theme === themeId);
        if (themePage) createTitle.textContent = themePage.h1;
      }
      // Trang theo đối tượng (o/sinh-nhat-me/…): chọn sẵn mối quan hệ để gợi ý lời chúc đúng người.
      if (recipient && relationsFor(occasion).some((r) => r.id === recipient)) {
        selectRelation(recipient);
        const audience = occasion.id === 'birthday' ? audienceByRelation(recipient) : null;
        if (audience) createTitle.textContent = audienceHeading(audience);
      }
      // Link "Gửi thiệp đáp lại": người gửi của thiệp trước thành người nhận, người nhận trước thành người gửi.
      if (to) nameInput.value = clampName(to);
      if (from) fromInput.value = clampName(from);
      if (to || from) {
        setError('name');
        setError('from');
        syncPreview();
      }
      hideResult();
    },
  };
}
