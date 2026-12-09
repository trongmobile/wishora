/**
 * Trang theo theme: o/<slug>/ (SINH RA bởi `npm run build:pages`, xem README). Dành cho theme là một trend người ta tìm riêng
 * trên Google, ví dụ "code cây thông Noel có tên": trang có tiêu đề SEO, nội dung và ảnh OG riêng; mở trang trần sẽ vào form
 * của dịp `occasion` với theme `theme` chọn sẵn (meta wishora-theme, xem js/app.js). Trang dịp và chân trang đều link tới đây.
 *
 * QUY TẮC: nội dung viết riêng cho trang (không chép từ trang dịp), lời chúc theo tools/marketing/message-rules.md
 * (không emoji, không hashtag, không nhắc tiền/quà) và không trùng lời chúc của dịp — tests/data.test.js kiểm tra.
 *
 * Trường:
 *   slug         thư mục o/<slug>/ (ổn định, đi vào URL và sitemap — không đổi sau khi phát hành)
 *   occasion     id dịp (js/data/occasions.js); theme phải nằm trong themeIds của dịp
 *   theme        id theme chọn sẵn trong form
 *   name         tên ngắn của trang (breadcrumb, chân trang, ảnh OG, og:title)
 *   seoTitle / seoDescription / ogDescription
 *   h1           tiêu đề form tạo thiệp trên trang này
 *   cover        { glyph, theme, name } ảnh OG; theme có `scene` thì ảnh OG vẽ luôn cảnh đó với tên `name`
 *   teaser / linkText   đoạn giới thiệu + chữ của link đặt trên trang dịp
 *   intro, steps, groups [{ title, wishes[] }], faq [{ q, a }]
 */
export const THEME_PAGES = Object.freeze([
  {
    slug: 'cay-thong-noel-co-ten',
    occasion: 'christmas',
    theme: 'starlight-tree',
    name: 'Cây thông Noel 3D có tên',
    seoTitle: 'Code cây thông Noel 3D có tên người yêu, tạo online không cần code — Wishora',
    seoDescription:
      'Tạo cây thông Noel 3D bằng hạt sáng, tên người nhận quấn quanh cây như dải đèn. Nhập tên, bấm tạo rồi gửi link qua Zalo, Messenger. Miễn phí, không cần sửa code hay lưu file HTML.',
    ogDescription: 'Cây thông Noel 3D bằng hạt sáng, tên người nhận quấn quanh cây. Nhập tên là có, gửi bằng một đường link.',
    h1: 'Tạo cây thông Noel 3D có tên',
    cover: { glyph: '🎄', theme: 'starlight-tree', name: 'Người thương' },
    teaser:
      'Trend "code cây thông Noel có tên" không cần biết code: nhập tên người nhận, Wishora dựng một cây thông 3D bằng hạt sáng xoay tròn, tên người ấy quấn quanh thân cây như dải đèn.',
    linkText: 'Tạo cây thông Noel có tên',
    intro: [
      'Cứ đến tháng 12, trend "code cây thông Noel có tên" lại xuất hiện khắp TikTok và Facebook: một cây thông xoay tròn làm từ hàng trăm hạt sáng, ngôi sao sáng trên ngọn, và tên của một người được quấn quanh thân cây. Người nhận mở đường link là thấy cây thông của riêng mình.',
      'Cách làm quen thuộc là chép một đoạn code HTML, sửa tên trong Notepad, lưu thành file rồi tìm cách gửi đi. Ở đây bạn bỏ qua hết các bước đó: nhập tên và lời chúc, cây thông được dựng ngay trên trình duyệt và gửi bằng một đường link, mở được trên cả điện thoại lẫn máy tính.',
    ],
    steps: [
      'Nhập tên người nhận: tên thật, biệt danh hay "Gia đình thân yêu" đều được, tên tiếng Việt có dấu vẫn hiển thị đầy đủ.',
      'Viết lời chúc hoặc chọn một mẫu bên dưới. Lời chúc hiện ngay dưới cây thông, kèm tên người gửi nếu bạn điền.',
      'Bấm "Tạo thiệp", sao chép đường link rồi gửi qua Zalo, Messenger hay Instagram. Người nhận bấm mở là cây thông hiện ra, tên được viết dần quanh cây từ gốc lên ngọn.',
    ],
    groups: [
      {
        title: 'Lời chúc gửi kèm cây thông cho người yêu',
        wishes: [
          'Cây thông này anh làm riêng cho em, mỗi hạt sáng là một lần anh nhớ em trong năm qua. Giáng sinh này mình cùng nhau đi dạo phố đông người nhé.',
          'Tên anh quấn quanh cây thông này giống như cách anh quấn quanh mọi suy nghĩ của em. Chúc anh một mùa Noel ấm áp, có em ở bên.',
          'Năm nay mình chưa được đón Noel cùng nhau, nên anh gửi trước một cây thông sáng đèn. Nhìn nó xoay là biết anh đang nghĩ về em.',
          'Em không biết viết code, nhưng em biết chọn đúng người để gửi cây thông có tên. Giáng sinh an lành nhé, người thương của em.',
        ],
      },
      {
        title: 'Lời chúc cho crush, người mình thầm thương',
        wishes: [
          'Cả cây thông này chỉ có đúng một cái tên, là tên bạn. Mong mùa Noel này bạn cười thật nhiều, và cho mình cơ hội đi cùng bạn một đoạn đường.',
          'Không dám nói thẳng nên mình gửi một cây thông có tên bạn. Chúc bạn Giáng sinh thật vui, đoán ra người gửi thì nhắn lại mình nhé.',
          'Mình đã thử viết lời chúc nhiều lần rồi xóa đi, cuối cùng chỉ muốn nói: Giáng sinh này mong bạn bình yên, và nhớ mặc ấm khi ra đường.',
        ],
      },
      {
        title: 'Lời chúc cho bạn bè và gia đình',
        wishes: [
          'Cây thông có tên bạn đây, xem xoay mỏi mắt luôn. Chúc bạn Giáng sinh vui hết nấc, năm mới bớt deadline và nhiều chuyến đi hơn.',
          'Gửi cả nhà một cây thông sáng đèn thay cho lời hẹn đoàn tụ. Chúc nhà mình Giáng sinh bình an, bữa tối nào cũng đủ mặt mọi người.',
          'Chúc bạn một mùa Giáng sinh ấm như ánh đèn trên cây thông này. Năm qua có mệt mỏi đến đâu, mong những ngày cuối năm thật nhẹ nhàng với bạn.',
        ],
      },
    ],
    faq: [
      {
        q: 'Có cần biết code hay cài phần mềm không?',
        a: 'Không. Cây thông được vẽ ngay trên trình duyệt của người nhận. Bạn chỉ nhập tên, lời chúc rồi gửi link, không phải chép code hay lưu file HTML.',
      },
      {
        q: 'Tên có dấu, tên dài có hiển thị đúng không?',
        a: 'Tên tiếng Việt có dấu hiển thị đầy đủ và được lặp lại quanh cây từ gốc lên ngọn. Tên càng ngắn thì lặp được càng nhiều vòng, nên tên gọi hoặc biệt danh thường đẹp nhất.',
      },
      {
        q: 'Người nhận mở bằng điện thoại được không?',
        a: 'Được. Link mở thẳng trong Zalo, Messenger hay trình duyệt điện thoại, không cần đăng nhập. Vuốt ngang trên cây thông để xoay cây nhanh hơn.',
      },
      {
        q: 'Muốn gửi cây thông cho nhiều người cùng lúc thì sao?',
        a: 'Dùng tính năng gửi hàng loạt: viết một lời chúc có {tên}, dán danh sách tên, mỗi người nhận được một link cây thông mang tên riêng của họ.',
      },
    ],
  },
]);

export const getThemePage = (slug) => THEME_PAGES.find((p) => p.slug === slug) ?? null;
/** Mọi lời chúc của một trang theo theme (phẳng). */
export const themePageWishes = (p) => p.groups.flatMap((g) => g.wishes);
