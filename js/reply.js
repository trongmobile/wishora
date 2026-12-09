/**
 * Nút "Gửi thiệp đáp lại" ở cuối thiệp: biến người nhận thành người gửi kế tiếp.
 * Mở trang tạo thiệp với tên người gửi điền sẵn vào ô người nhận, còn tên người nhận cũ thành người gửi mới —
 * nên thiệp đáp lại cũng mang nút "Gửi thiệp đáp lại" và vòng lan truyền không đứt.
 *
 * Mặc định đáp lại bằng cùng dịp (Tết đáp Tết). Dịp chỉ đi một chiều (sinh nhật, 20/11, tốt nghiệp…) khai báo
 * `reply: 'thank-you'` trong occasions.js để đáp lại bằng lời cảm ơn; xóa khai báo đó là đáp lại cùng dịp.
 */
import { getOccasion } from './occasion-engine.js';
import { routeHref } from './router.js';
import { cleanName, LIMITS } from './url-state.js';

/** Dịp dùng để đáp lại thiệp của `occasion` (không có `reply` hoặc `reply` không hợp lệ → chính dịp đó). */
export const replyOccasion = (occasion) => (occasion.reply && getOccasion(occasion.reply)) || occasion;

/**
 * @param occasion dịp của thiệp vừa mở
 * @param {{name?:string, from?:string}} card name = người nhận thiệp (sẽ thành người gửi), from = người gửi thiệp (sẽ thành người nhận)
 * @returns {{href:string, label:string, occasionId:string}}
 */
export function replyAction(occasion, { name = '', from = '' } = {}) {
  const target = replyOccasion(occasion);
  const to = cleanName(from).slice(0, LIMITS.name);
  const me = cleanName(name).slice(0, LIMITS.from);
  const base = target.id === 'thank-you' ? 'Gửi lời cảm ơn đáp lại' : 'Gửi thiệp đáp lại';
  return {
    href: routeHref('create', { occasion: target.id, to, from: me }),
    label: to ? `${base} cho ${to}` : base,
    occasionId: occasion.id,
  };
}
