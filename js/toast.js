/** Thông báo nổi ngắn (phần tử #toast trong index.html), dùng chung cho các trang. */
let timer = 0;

export function showToast(text) {
  const el = document.querySelector('#toast');
  if (!el) return;
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => el.classList.remove('show'), 2400);
}
