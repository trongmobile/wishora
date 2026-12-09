/**
 * Đếm lượt nhấn nút bằng GoatCounter (đã nhúng trong index.html, không cookie, không lưu dữ liệu cá nhân).
 * Mỗi lượt nhấn là một "event" với đường dẫn cố định dạng click/<tên>[/<dịp>]:
 *   click/create-card/<id dịp>   nhấn "Tạo thiệp" trên thẻ dịp (Khám phá, Dịp nổi bật, Sắp đến ngày đặc biệt)
 *   click/share                  nhấn "Chia sẻ…" (hộp thoại chia sẻ của thiết bị)
 *   click/copy-link              nhấn "Sao chép liên kết"
 *   click/video-export           nhấn "Xuất video MP4 (điện thoại)"
 *   click/video-download         nhấn "Tải video về máy"
 *   click/share-video            nhấn "Gửi video…"
 *   click/reply-card/<id dịp>    người nhận nhấn "Gửi thiệp đáp lại" ở cuối thiệp được gửi (id dịp của thiệp vừa mở)
 *   click/make-own/<id dịp>      người nhận nhấn "Hoặc tạo thiệp cho người khác" ở cuối thiệp được gửi
 *   click/bulk-generate          nhấn "Tạo danh sách liên kết" ở trang gửi hàng loạt
 *   click/bulk-copy-all          nhấn "Sao chép tất cả" ở trang gửi hàng loạt
 *   click/bulk-download          nhấn "Tải CSV" ở trang gửi hàng loạt
 *   click/bulk-copy-one          nhấn "Sao chép" ở một dòng của danh sách liên kết
 * Không bao giờ gửi tên người nhận, lời chúc hay liên kết thiệp. Script GoatCounter chưa tải xong/bị chặn → bỏ qua, không lỗi.
 */
export const EVENTS = Object.freeze({
  'create-card': 'Nhấn Tạo thiệp trên thẻ dịp',
  share: 'Nhấn Chia sẻ',
  'copy-link': 'Nhấn Sao chép liên kết',
  'video-export': 'Nhấn Xuất video',
  'video-download': 'Nhấn Tải video về máy',
  'share-video': 'Nhấn Gửi video',
  'reply-card': 'Người nhận nhấn Gửi thiệp đáp lại',
  'make-own': 'Người nhận nhấn Tạo thiệp cho người khác',
  'bulk-generate': 'Nhấn Tạo danh sách liên kết (gửi hàng loạt)',
  'bulk-copy-all': 'Nhấn Sao chép tất cả (gửi hàng loạt)',
  'bulk-download': 'Nhấn Tải CSV (gửi hàng loạt)',
  'bulk-copy-one': 'Nhấn Sao chép một liên kết (gửi hàng loạt)',
});

/** @param {keyof typeof EVENTS} name @param {string} [detail] ví dụ id dịp */
export function track(name, detail = '') {
  if (!(name in EVENTS)) return;
  const safe = String(detail).replace(/[^a-z0-9-]/gi, '').slice(0, 60);
  const path = `click/${name}${safe ? `/${safe}` : ''}`;
  try {
    globalThis.goatcounter?.count?.({ path, title: EVENTS[name], event: true });
  } catch {
    /* thống kê không được làm hỏng chức năng */
  }
}
