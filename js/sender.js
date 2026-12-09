/**
 * Tên người gửi (hoặc cửa hàng) nhớ trên máy này cho lần tạo thiệp sau — chỉ là tiện ích của form tạo thiệp và gửi hàng loạt.
 * Link thiệp không bao giờ phụ thuộc vào nó. Trình duyệt chặn lưu trữ (chế độ riêng tư…) thì bỏ qua, không lỗi.
 */
import { cleanName, LIMITS } from './url-state.js';

const KEY = 'wishora.from';
const clamp = (s) => cleanName(s).slice(0, LIMITS.from);

export function loadSender() {
  try {
    return clamp(localStorage.getItem(KEY) ?? '');
  } catch {
    return '';
  }
}

export function saveSender(value) {
  try {
    const v = clamp(value);
    if (v) localStorage.setItem(KEY, v);
    else localStorage.removeItem(KEY);
  } catch {
    /* bỏ qua */
  }
}
