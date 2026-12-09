/**
 * Gửi hàng loạt: một mẫu lời chúc có {tên} + danh sách tên → mỗi người một liên kết thiệp riêng.
 * Dữ liệu thiệp vốn nằm trong liên kết nên mọi thứ chạy ở phía trình duyệt, không có máy chủ.
 * Module thuần (không đụng DOM) để test bằng node.
 */
import { validateCard, buildCardUrl, cleanName, withCampaign } from './url-state.js';

/** Số người tối đa mỗi lần: đủ cho một đợt chúc Tết của shop/HR, và danh sách kết quả vẫn mượt trên điện thoại. */
export const BULK_MAX = 500;
/** Liên kết dài hơn mức này có thể bị một số ứng dụng chat cắt ngắn (cùng ngưỡng với form tạo thiệp). */
export const LONG_URL = 1800;

/** {tên}, {Tên}, {TÊN}, {ten}, { tên } đều được; cả dạng Unicode tổ hợp lẫn dựng sẵn. */
const PLACEHOLDER = /\{\s*(?:tên|ten)\s*\}/giu;
const BULLET = /^\s*(?:[-–—•*·]+|\d+[.)])\s+/u;

export const hasPlaceholder = (template) => new RegExp(PLACEHOLDER.source, 'iu').test(String(template ?? '').normalize('NFC'));

/** Thay mọi {tên} trong mẫu bằng tên người nhận. */
export function fillTemplate(template, name) {
  return String(template ?? '').normalize('NFC').replace(PLACEHOLDER, () => name);
}

/**
 * Tách danh sách tên: mỗi dòng một người, giữ nguyên thứ tự (kết quả dán lại cạnh danh sách gốc cho khớp dòng).
 * Dòng trống bị bỏ qua. Dán từ Excel/Google Sheets thì lấy cột đầu. Gạch đầu dòng và số thứ tự ("1.", "-", "•") bị bỏ.
 * Tên trùng nhau vẫn giữ (hai người cùng tên sẽ nhận cùng một liên kết), chỉ đếm để báo.
 */
export function parseNames(text) {
  const names = String(text ?? '')
    .split(/\r\n?|\n/)
    .map((line) => cleanName(line.split('\t')[0].replace(BULLET, '').replace(/^["“”]+|["“”]+$/g, '')))
    .filter(Boolean);
  const seen = new Set();
  let duplicates = 0;
  for (const n of names) {
    const key = n.normalize('NFC').toLocaleLowerCase('vi');
    if (seen.has(key)) duplicates++;
    else seen.add(key);
  }
  return { names, duplicates };
}

/**
 * @param {{template:string, names:string[], occasion:string, theme:string, title?:string, from?:string, anim?:boolean, sound?:boolean}} input
 * @param {string} [base] địa chỉ trang của dịp (mặc định theo shareBase); test truyền vào để không phụ thuộc DOM
 * @returns {{rows: {name:string, url:string, error:string, long:boolean}[], ok:number, failed:number, long:number}}
 *   Mỗi dòng ứng với một tên theo đúng thứ tự; dòng lỗi có `error` và `url` rỗng. Mọi liên kết đã qua validateCard
 *   nên chắc chắn mở được. Liên kết gắn utm_campaign=bulk để GoatCounter phân biệt người nhận đến từ gửi hàng loạt.
 */
export function buildBulk({ template, names, occasion, theme, title = '', from = '', anim = true, sound = true }, base) {
  const rows = names.slice(0, BULK_MAX).map((name) => {
    const message = fillTemplate(template, name);
    const { ok, data, errors } = validateCard({ occasion, name, message, theme, title, from });
    if (!ok) {
      const reason = errors.name ?? errors.message ?? errors.title ?? errors.from ?? errors.theme ?? errors.occasion;
      return { name, url: '', error: reason, long: false };
    }
    const url = withCampaign(buildCardUrl({ ...data, anim, sound }, base), 'bulk');
    return { name, url, error: '', long: url.length > LONG_URL };
  });
  const failed = rows.filter((r) => r.error).length;
  return { rows, ok: rows.length - failed, failed, long: rows.filter((r) => r.long).length };
}

/** Tên + liên kết, cách nhau bằng Tab, mỗi người một dòng: dán vào Excel/Google Sheets ra hai cột. */
export const toTsv = (rows) => rows.map((r) => `${r.name}\t${r.error ? `LỖI: ${r.error}` : r.url}`).join('\n');

/** Chỉ cột liên kết, đúng thứ tự dòng (dòng lỗi để trống) để dán cạnh danh sách gốc. */
export const linksOnly = (rows) => rows.map((r) => r.url).join('\n');

const csvCell = (v) => `"${String(v).replace(/"/g, '""')}"`;
/** CSV có BOM UTF-8 để Excel đọc đúng tiếng Việt. */
export const toCsv = (rows) =>
  `﻿${['Tên,Liên kết,Ghi chú', ...rows.map((r) => [csvCell(r.name), csvCell(r.url), csvCell(r.error)].join(','))].join('\r\n')}\r\n`;
