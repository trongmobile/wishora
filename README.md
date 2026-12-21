# Wishora — A greeting for every special moment

**Gửi lời thương, trao niềm vui.** Wishora là website tĩnh (HTML + CSS + JavaScript thuần) giúp tạo thiệp chúc mừng cá nhân hóa cho nhiều dịp trong năm — sinh nhật, Tết, 8/3, 20/10, 20/11, Giáng sinh… — và chia sẻ bằng một đường link. Không backend, không database, không đăng nhập.

## Tính năng

- **Trang chủ đa dịp**: hero, "Sắp đến ngày đặc biệt" (đếm ngược theo ngày hiện tại, múi giờ `Asia/Ho_Chi_Minh`), dịp nổi bật, bộ sưu tập theme.
- **34 dịp** chia thành 8 danh mục, **53 theme** (18 theme sinh nhật gồm 6 theme cũ + 12 theme mới: Neon Arcade, Sunset Beach, Ocean Splash, Strawberry Cake, Dino Party, Vintage Paper, Rose Champagne, Unicorn Dream, Honey Bee, Paper Minimal, Pizza Party, Winter Frost; cùng 35 theme cho dịp khác), mỗi dịp có lời chúc, tiêu đề, nút mở thiệp và tông (vui / trang trọng / lãng mạn) riêng.
- **Khám phá dịp lễ**: tìm kiếm có dấu/không dấu, lọc theo danh mục, tháng, khu vực, quốc gia (cho Ngày của Mẹ/Cha).
- **Tạo thiệp**: chọn dịp → nhập người nhận → chọn mối quan hệ để nhận lời chúc gợi ý (sửa tự do) → tiêu đề tùy chọn → theme tương thích → live preview (điện thoại/máy tính, toàn màn hình) → tạo link, sao chép, chia sẻ.
- **Hiệu ứng âm thanh** (`js/sfx.js`, Web Audio, không cần file): tiếng mở hộp quà/phong bì, rồi tiếng khi lời chúc hiện ra — mỗi tông có âm riêng (vui: chuông lấp lánh + pháo giấy; ấm áp: chuông nhẹ; lãng mạn: hạc cầm; trang trọng: chuông trầm, không pháo). Người gửi bật/tắt trong form (`effects=mute` trong link), người nhận có nút "Âm thanh" để tắt; chỉ phát sau khi người nhận bấm mở/phát lại (không tự phát). Live preview không phát tiếng, nghe thử bằng "Xem trước thiệp".
- **Dropdown tự dựng** (`js/dropdown.js`): các ô chọn (Dịp chúc mừng, Tháng, Khu vực, Quốc gia) thay `<select>` gốc bằng danh sách có biểu tượng, dòng phụ (ngày/đếm ngược) và radio chọn; desktop là popover có ô tìm kiếm (không dấu cũng được), điện thoại là bottom-sheet. `<select>` gốc vẫn nằm ẩn trong DOM nên `.value`/`change` hoạt động như cũ. Bàn phím: ↑ ↓ Home End Enter Esc. Dùng cho select mới: `enhanceSelect(select)`; tuỳ chọn có `data-icon`, `data-theme`, `data-sub` sẽ hiện tương ứng.
- **Xuất video MP4 khổ điện thoại** (`js/video-export.js`): nút "Xuất video MP4 (điện thoại)" trong form tạo thiệp tạo video H.264 720×1280 (30 khung/giây, ~6 giây, ~1–2 MB; theme cây thông Noel ~9 giây, ~3 MB) ngay trên trình duyệt, rồi tải về hoặc gửi bằng Web Share (có trên điện thoại). Video được **vẽ lại trên canvas** từ cấu hình theme/dịp (nền, khung chữ, font, hạt trang trí, confetti, câu chữ hiện lần lượt, ký tự trang trí; dịp trang trọng không confetti) — giống thiệp về màu/bố cục/kiểu chữ nhưng **không phải bản quay màn hình**: không có hộp quà/phong bì mở, hiệu ứng mờ kính và âm thanh. Mã hóa bằng WebCodecs (`VideoEncoder`, có trên Chrome/Edge 94+, Safari 16.4+, Firefox 130+) và đóng gói MP4 bằng [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) (MIT, đã đặt sẵn trong `js/vendor/`, không cần CDN). Trình duyệt không có WebCodecs sẽ báo "chưa hỗ trợ tạo video".
- **Biến người nhận thành người gửi** (`js/reply.js`): cuối màn hình mở thiệp là nút lớn "Gửi thiệp đáp lại cho <người gửi>", dùng màu nút của theme nên nổi bật mà vẫn hợp thiệp, hiện sau cùng sau lời chúc. Nút mở trang tạo thiệp cùng dịp, điền sẵn tên người gửi vào ô người nhận và tên người nhận cũ vào ô người gửi, nên thiệp đáp lại cũng mang nút "Gửi thiệp đáp lại" và vòng lan truyền không đứt. Dịp chỉ đi một chiều (sinh nhật, Ngày của Mẹ/Cha, 20/11, 27/2, 1/6, tốt nghiệp, thăng chức, khai trương, tân gia, em bé, thành công, mau khỏe, may mắn, xin lỗi) đáp lại bằng lời cảm ơn ("Gửi lời cảm ơn đáp lại…"); muốn đổi dịp nào về "cùng dịp" thì xóa khai báo `reply` của dịp đó trong `occasions.js`. Dưới nút có lối đi phụ "Hoặc tạo thiệp cho người khác". Tên người gửi do người tạo điền ở ô **Người gửi** (tùy chọn, tên bạn hoặc cửa hàng; trình duyệt nhớ cho lần sau), hiện cuối thiệp dạng "Từ …". Không có người gửi thì nút vẫn có, chỉ không điền sẵn người nhận.
- **Nhãn dịp sắp tới ở hero** (`featuredSeason()` trong `occasion-engine.js`, dựng trong `renderSeason()` của `pages.js`): dịp gần nhất trong 60 ngày tới ("Giáng sinh 25/12 · Còn 4 ngày"), bấm vào mở thẳng form của dịp đó. Tự đổi theo ngày, không cần sửa tay; không có dịp nào trong 60 ngày thì nhãn ẩn. Phần tử `#hero-season` nằm sẵn trong `index.html` (ẩn), nên crawler không thấy nội dung đổi theo ngày. Tiêu đề hero (`<h1>`) bằng tiếng Việt, khớp từ khóa người dùng tìm.
- **Form tạo thiệp gọn**: ô lời chúc được **điền sẵn gợi ý đầu tiên** (`autoWishFor()` trong `occasion-engine.js`) nên chỉ cần nhập tên người nhận là có thiệp hoàn chỉnh và xem trước hiện ngay. Đổi dịp hoặc mối quan hệ thì lời điền sẵn đổi theo; lời người dùng tự viết hoặc tự chọn từ gợi ý thì giữ nguyên. Người nhận và người gửi nằm cùng một hàng; tiêu đề thiệp và các công tắc hiệu ứng/âm thanh/nhạc nằm trong mục thu gọn "Tùy chỉnh thêm" (`<details id="more-options">`, tự mở khi ô tiêu đề báo lỗi).
- **Gửi hàng loạt** (`?page=bulk`, `js/bulk.js` + `js/bulk-lib.js`): cho shop, sales, HR phải chúc hàng chục đến hàng trăm người. Ba bước: chọn dịp và viết mẫu lời chúc có `{tên}` (cũng nhận `{Tên}`, `{ten}`), dán danh sách tên (mỗi dòng một người; dán từ Excel/Google Sheets lấy cột đầu; bỏ gạch đầu dòng và số thứ tự), rồi nhận danh sách liên kết riêng từng người. Kết quả giữ nguyên thứ tự dòng: "Sao chép tên + liên kết" (dán vào Sheets ra hai cột), "Chỉ cột liên kết" (dán cạnh danh sách gốc), "Tải CSV" (có BOM cho Excel), từng dòng có Sao chép / Gửi… (Web Share trên điện thoại), bấm tên để xem thử thiệp của người đó. Tối đa 500 người mỗi lần; tên quá 60 ký tự hoặc lời chúc quá 1.000 ký tự sau khi thay tên bị báo lỗi riêng từng dòng; hai người trùng tên nhận cùng một liên kết. Mọi liên kết đã qua cùng bước kiểm tra với thiệp thường và gắn `utm_campaign=bulk` để GoatCounter thấy người nhận đến từ gửi hàng loạt. Chạy hoàn toàn ở trình duyệt, danh sách tên không rời khỏi máy. Ô **Người gửi / cửa hàng** hiện ở cuối mọi thiệp và điền sẵn cho người đáp lại; đây cũng là chỗ có thể đặt tên/logo cửa hàng và thu phí về sau (logo chưa làm: link thiệp mang toàn bộ dữ liệu nên ảnh cần chỗ lưu riêng).
- **Sinh nhật theo người nhận** (`js/data/birthday-audiences.js`): lượt truy cập theo dịp lễ lên xuống theo mùa còn sinh nhật thì ngày nào cũng có, nên ngoài trang sinh nhật chung còn 10 trang riêng cho mẹ, bố, vợ, chồng, người yêu, bạn thân, sếp, đồng nghiệp, con, cô giáo (`o/sinh-nhat-me/`, `o/sinh-nhat-bo/`…). Mỗi trang có tiêu đề/mô tả SEO riêng, mở đầu riêng, 12–14 lời chúc viết riêng (chia nhóm theo giọng/tình huống, ví dụ "xúc động", "ngắn gọn", "hài hước", "từ cả nhóm"), gợi ý cách viết và ảnh OG riêng; mở trang vào form sinh nhật với mối quan hệ đã chọn sẵn. Xem "Sinh nhật theo người nhận" bên dưới để biết cách thêm đối tượng.
- **Cây thông Noel 3D có tên** (theme `starlight-tree`, mặc định của dịp Giáng sinh): bắt trend "code cây thông Noel có tên". Màn hình chúc mừng mở đầu bằng một cây thông 3D làm từ hạt sáng xoay tròn, tên người nhận quấn quanh cây như dải đèn và được "viết" dần từ gốc lên ngọn; vuốt ngang để xoay cây, tắt hiệu ứng thì còn một khung hình tĩnh. Vẽ bằng canvas 2D, không thư viện (`js/tree-scene.js`); video MP4 dùng chung bộ vẽ: cây thành hình to giữa khung, tên quấn quanh cây, rồi cây thu lên trên nhường chỗ cho lời chúc và xoay tới hết video (~9 giây), hợp để đăng TikTok/Reels. Có trang SEO riêng `o/cay-thong-noel-co-ten/` (`js/data/theme-pages.js`), ảnh OG vẽ luôn cây thông.
- Dịp trang trọng (20/11, 27/2, 13/10…) không dùng confetti/trái tim; dịp tình yêu chỉ có theme tình yêu khi người tạo chủ động chọn dịp đó; Tết có câu đối.
- Tương thích ngược: link sinh nhật cũ `?name=…&message=…&theme=…[&anim=0]` vẫn mở đúng.
- Hỗ trợ `prefers-reduced-motion`, bàn phím, skip link, `aria-current`, focus chuyển trang.

## Kiến trúc

```
wishora/
├── index.html              # một trang HTML duy nhất, các "trang" bật/tắt bằng JS
├── css/
│   ├── main.css            # design tokens, form tạo thiệp, cấu trúc thiệp (.stage)
│   ├── occasions.css       # header/nav, trang chủ, danh sách dịp, bộ sưu tập
│   ├── themes.css          # mỗi theme = một khối [data-theme="<id>"] (biến CSS)
│   └── animations.css      # keyframes, hộp quà, phong bì
├── js/
│   ├── app.js              # điểm vào: thiệp chia sẻ hoặc website nhiều trang
│   ├── router.js           # router query string (?page=...), history, nút quay lại
│   ├── url-state.js        # tạo/đọc/kiểm tra URL thiệp (nơi DUY NHẤT đụng vào query của thiệp)
│   ├── creator.js          # form tạo thiệp, gợi ý lời chúc, preview, chia sẻ
│   ├── bulk.js             # trang gửi hàng loạt (giao diện); bulk-lib.js là phần tính toán thuần, có test
│   ├── reply.js            # nút "Gửi thiệp đáp lại": dịp đáp lại, tên điền sẵn, nhãn
│   ├── greeting.js         # render thiệp (intro + màn chúc mừng + hiệu ứng), dùng chung
│   ├── theme-picker.js, occasion-select.js, sender.js, clipboard.js, toast.js  # phần dùng chung giữa form tạo thiệp và gửi hàng loạt
│   ├── pages.js            # render trang chủ / dịp lễ / bộ sưu tập
│   ├── occasion-engine.js  # truy vấn dịp: tìm kiếm, lọc, sắp tới, gợi ý
│   ├── calendar.js         # tính ngày kế tiếp (cố định / âm lịch / theo quy tắc)
│   ├── music.js            # nhạc Happy Birthday (Web Audio, chỉ dịp sinh nhật)
│   ├── analytics.js        # đếm lượt nhấn nút (GoatCounter events)
│   ├── fx.js               # hạt trang trí nền + confetti dùng chung (thiệp và hero)
│   ├── tree-scene.js       # cây thông Noel 3D hạt sáng có tên (canvas 2D) cho theme có `scene`
│   ├── dropdown.js         # dropdown tự dựng thay <select> (popover / bottom-sheet)
│   ├── sfx.js              # hiệu ứng âm thanh (Web Audio)
│   ├── video-export.js     # xuất video MP4 khổ điện thoại (vẽ canvas + WebCodecs + mp4-muxer)
│   ├── vendor/mp4-muxer.esm.js  # thư viện đóng gói MP4 (MIT)
│   └── data/
│       ├── occasions.js    # danh mục dịp lễ
│       ├── themes.js       # cấu hình JS của theme
│       ├── messages.js     # lời chúc mẫu + danh sách mối quan hệ
│       ├── messages-auto.js  # lời chúc mẫu do workflow SEO hằng tuần sinh (xem "SEO hằng tuần")
│       ├── birthday-audiences.js  # 10 trang sinh nhật theo người nhận: nội dung, lời chúc riêng từng trang
│       ├── theme-pages.js  # trang theo theme (o/cay-thong-noel-co-ten/): nội dung, lời chúc, hỏi đáp
│       └── lunar-calendar.js  # bảng ngày âm lịch đã xác minh
├── o/<dịp>/index.html      # trang tĩnh theo dịp và theo người nhận (o/sinh-nhat-me/…) (SINH RA, xem "Metadata theo dịp")
├── assets/illustrations/   # tranh SVG minh họa riêng (ví dụ bao lì xì Việt Nam với hoa mai cho Tết)
├── assets/og/              # og-image chung + ảnh OG theo dịp (SINH RA)
├── sitemap.xml, robots.txt # SINH RA, xem "SEO"
├── tools/                  # build-pages.mjs (sinh trang + ảnh OG), gen-lunar.mjs
│   └── marketing/          # SEO hằng tuần với Gemini, số liệu GoatCounter
├── tests/                  # node:test
└── package.json            # chỉ để chạy test (`"type": "module"`)
```

Dữ liệu (dịp, theme, lời chúc, lịch) tách khỏi logic; thêm dịp/theme/lời chúc không cần sửa JS logic.

## URL

| Mục đích | URL |
|---|---|
| Trang chủ | `./` |
| Danh sách dịp | `?page=occasions` (`&category=vietnamese\|international\|family\|love\|birthday\|tet\|women\|custom\|upcoming`, `&month=10`, `&region=VN`, `&country=US`, `&q=phu+nu`, `&themes=1`) |
| Bộ sưu tập / Hướng dẫn | `?page=collections`, `?page=guide` |
| Tạo thiệp | `?page=create&occasion=women-day-20-10[&theme=floral-garden]` (tùy chọn `&recipient=<mối quan hệ>` chọn sẵn quan hệ, `&to=<tên>` điền người nhận, `&from=<tên>` điền người gửi — nút "Gửi thiệp đáp lại" dùng `to` và `from`) |
| Gửi hàng loạt | `?page=bulk[&occasion=tet]` |
| **Thiệp chia sẻ** | `o/<occasion>/?type=greeting&occasion=<id>&name=&message=&theme=[&title=][&from=][&effects=off,mute]` (trang tĩnh của dịp, xem "Metadata theo dịp") |
| Thiệp sinh nhật | `o/birthday/?type=birthday&name=&message=&theme=[&effects=off]` |
| Thiệp sinh nhật cũ / link ở gốc site | `?name=&message=&theme=[&anim=0]`, `?type=greeting&occasion=…` (vẫn hợp lệ, chỉ không có ảnh xem trước riêng) |

Có tham số thiệp mà **không có** `?page=` → hiện thiệp. Có `?page=` → hiện website. Quy tắc kiểm tra: `occasion` phải là dịp đang `enabled`, `theme` phải nằm trong `themes.js`, tên ≤ 60, người gửi (`from`, không bắt buộc) ≤ 60, tiêu đề ≤ 80, lời chúc ≤ 1.000 ký tự, ký tự điều khiển bị loại bỏ. Nội dung luôn gán bằng `textContent` (không `innerHTML`/`eval`). Link sai → quay về trang chủ kèm thông báo thân thiện. URL không phụ thuộc `localStorage`. `theme` không bắt buộc tương thích với `occasion` khi *đọc* link (để link luôn mở được); chỉ trang tạo thiệp giới hạn theme theo dịp.

## Danh sách dịp

- **Sinh nhật & kỷ niệm**: Sinh nhật · Ngày kỷ niệm cá nhân · Kỷ niệm yêu nhau
- **Tết & năm mới**: Tết Dương lịch 01/01 · Tết Nguyên Đán (âm lịch) · Giao thừa (âm lịch) · Chúc mừng năm mới · Khai xuân đầu năm
- **Ngày của phụ nữ**: Quốc tế Phụ nữ 08/03 · Phụ nữ Việt Nam 20/10
- **Gia đình**: Ngày của Mẹ · Ngày của Cha (theo quy tắc, chọn quốc gia) · Gia đình Việt Nam 28/06 · Quốc tế Thiếu nhi 01/06
- **Tình yêu & tình bạn**: Valentine 14/02 · White Day 14/03 · Quốc tế Tình bạn 30/07
- **Ngày lễ Việt Nam**: Nhà giáo 20/11 · Thầy thuốc 27/02 · Doanh nhân 13/10
- **Quốc tế & lễ hội**: Giáng sinh 25/12 · Halloween 31/10 · Quốc tế Hạnh phúc 20/03
- **Cá nhân hóa** (không countdown): tốt nghiệp, thăng chức, khai trương, tân gia, em bé chào đời, thành công, cảm ơn, xin lỗi, chúc mau khỏe, chúc may mắn, lời chúc tự do

## Cách thêm dịp lễ mới

Thêm một `make({...})` vào mảng `OCCASIONS` trong `js/data/occasions.js`:

```js
make({
  id: 'ngay-moi', name: 'Tên dịp', category: 'family', ...fixed(9, 15),   // fixed(tháng, ngày) | lunar(key) | none | rule
  description: 'Mô tả ngắn.', headline: 'Dòng đầu của thiệp', introTitle: 'Tiêu đề màn mở đầu',
  tone: 'warm',                       // warm | festive | romantic | solemn (solemn: theme nên có confetti: null)
  themeIds: ['family-warmth', 'sunny-bright'], suggestedRecipients: ['family', 'friend'],
  keywords: ['tu khoa khong dau'], cover: { glyph: '🎁', theme: 'sunny-bright' },
}),
```

Rồi thêm lời chúc cho cùng `id` trong `js/data/messages.js`. `id` là khóa ổn định đi vào URL — **không đổi id** của dịp đã phát hành. Đặt `enabled: false` để tắt một dịp (link cũ sẽ báo không hợp lệ).

## Sinh nhật theo người nhận

Thêm một đối tượng (ví dụ ông bà) vào `BIRTHDAY_AUDIENCES` trong `js/data/birthday-audiences.js`: `slug` (`sinh-nhat-<đối tượng>`, không đổi sau khi phát hành), `relation` (id trong `RELATIONS` và nằm trong `suggestedRecipients` của dịp `birthday`), `who`, `name`, `seoTitle`, `seoDescription`, `cover`, `intro`, `groups`, `tips`. Rồi `npm run build:pages` (sinh `o/<slug>/index.html`, sitemap, link ở chân trang và ở trang `o/birthday/`) và vẽ ảnh OG (build đầy đủ, cần Chrome). `tests/audiences.test.js` chặn trang mỏng: mỗi trang cần ≥ 12 lời chúc, ≥ 3 nhóm, mở đầu và mẹo viết đủ dài, và **không có lời chúc trùng** (hay mở đầu giống 6 từ đầu) giữa các trang hoặc với lời chúc sinh nhật chung. Viết lời chúc riêng cho từng người nhận, đừng chỉ đổi tên đối tượng: Google coi trang gần giống nhau là trang mỏng. Lời chúc ở đây không nằm trong `messages.js` để trang `o/birthday/` không lặp nội dung.

## Cách thêm theme

1. `js/data/themes.js`: thêm `g(group, id, name, description, colors, 'gift' | 'envelope', { sample, seal, decor, ambient, confetti })` (`confetti: null` cho dịp trang trọng).
2. `css/themes.css`: thêm khối `[data-theme="<id>"]` với các biến (`--bg`, `--ink`, `--panel-*`, `--font-display`, `--btn-*`, `--gift-*` hoặc `--env-*`, `--emoji`…) — sao chép từ một theme có sẵn. Ký tự trang trí góc và huy hiệu lấy từ `decor`, không cần CSS riêng.
3. Thêm `id` vào `themeIds` của các dịp tương thích. Dùng font mới thì thêm vào link Google Fonts trong `index.html`.
4. Không bắt buộc: `scene: { kind: 'tree', colors, text, glow }` để màn hình chúc mừng mở đầu bằng cảnh canvas (hiện có cây thông 3D có tên, `js/tree-scene.js`). Theme là một trend người ta tìm riêng thì thêm trang theo theme vào `THEME_PAGES` (`js/data/theme-pages.js`: `slug`, `occasion`, `theme`, nội dung, lời chúc, hỏi đáp), chạy `npm run build:pages`: trang có `<meta name="wishora-theme">` để form chọn sẵn theme, được trang dịp, chân trang và sitemap link tới. `tests/theme-pages.test.js` kiểm tra nội dung và lời chúc không trùng lời chúc của dịp.

## Cách thêm lời chúc mẫu

Trong `js/data/messages.js`: `MESSAGES['<occasion-id>'] = { default: [...], <relationId>: [...] }`. Khi người dùng chọn mối quan hệ có danh sách riêng thì dùng danh sách đó, nếu không dùng `default`. Mối quan hệ mới: thêm vào `RELATIONS` rồi vào `suggestedRecipients` của dịp.

## Cách cấu hình ngày âm lịch

Không có công thức đổi lịch trong runtime. Ngày dương của các dịp âm lịch nằm trong bảng `js/data/lunar-calendar.js`, theo từng năm. **Năm chưa có trong bảng → không countdown** (dịp vẫn hiển thị trong danh mục).

1. Sinh dữ liệu tham khảo: `node tools/gen-lunar.mjs 2030 2035` (thuật toán Hồ Ngọc Đức, UTC+7).
2. **Đối chiếu với lịch chính thức/lịch nghỉ lễ do Nhà nước công bố** rồi mới thêm vào bảng. (Thuật toán cho ra 02/02/2030 cho Tết 2030 trong khi nguồn tham khảo là 03/02/2030, nên 2030+ chưa được đưa vào bảng.)
3. Thêm test đối chiếu trong `tests/calendar.test.js`.

Hiện có: Tết 2025–2029 (đã đối chiếu với lịch chính thức). Dịp âm lịch khác (ví dụ 10/3 âm) cần thêm khóa mới vào bảng và `lunar('<khóa>')` ở dịp tương ứng. Giao thừa = Tết − 1 ngày. Dịp có ngày theo quốc gia (Mẹ/Cha) cấu hình trong `dateConfig.byCountry`; quốc gia chưa có quy tắc → không countdown.

## Chạy local và kiểm thử

```bash
python3 -m http.server 8000      # hoặc: npm start / npx serve .
```

Mở `http://localhost:8000`. Dự án dùng ES modules nên **không mở bằng `file://`**.

```bash
npm test      # node --test tests/*.test.js: lịch, URL (kể cả người gửi), dữ liệu, tìm kiếm, trang tĩnh theo dịp và theo người nhận, SEO, lời chúc mẫu, nút đáp lại, gửi hàng loạt, thống kê, SEO hằng tuần (78 test)
```

## Triển khai

**GitHub Pages**: workflow `.github/workflows/pages.yml` triển khai thư mục gốc khi push `main` (hoặc Settings → Pages → Deploy from a branch). Liên kết tự dùng đúng đường dẫn `/<repo>/` vì mọi link nội bộ đều là query-only (`?page=…`), không cần rewrite.

**Netlify**: kéo thả thư mục, hoặc nối repo với Build command để trống, Publish directory là `.`.

**Vercel / domain riêng**: không cần build; code không hardcode domain khi tạo link thiệp.

## Metadata theo dịp (prerender)

Crawler của Zalo/Facebook/Messenger không chạy JavaScript, nên mỗi dịp có một **trang tĩnh riêng** `o/<slug>/index.html` (cùng app, chỉ khác `<title>`, mô tả, `og:*`, `twitter:*` và có `<base href="../../">`) cùng **ảnh OG riêng** `assets/og/<slug>.png` (1200×630, vẽ bằng màu/font/hình của theme đại diện của dịp). Link chia sẻ do trang tạo thiệp sinh ra trỏ vào trang này (`shareBase()` trong `js/url-state.js`, gốc site lấy từ `document.baseURI`, không hardcode domain). Mở `o/<slug>/` trần (không kèm thiệp) sẽ vào thẳng form tạo thiệp của dịp đó. Các trang sinh nhật theo người nhận (`o/sinh-nhat-me/`…) sinh ra cùng cách (cùng `birthday` nhưng thêm `<meta name="wishora-recipient">` để form chọn sẵn mối quan hệ, tiêu đề H1 `Tạo thiệp sinh nhật cho <người nhận>`, breadcrumb 3 cấp, ảnh OG riêng); link thiệp tạo từ các trang này vẫn trỏ vào `o/birthday/`.

Các file này được **sinh ra và commit vào repo** (GitHub Pages/Netlify chỉ phát file tĩnh, không cần bước build):

```bash
npm i                    # lần đầu: cài playwright-core
npm run build:pages      # sinh o/*/index.html + assets/og/*.png (cần Chrome; đặt CHROME_PATH nếu không phải macOS)
npm run build:pages -- --html   # chỉ sinh HTML, không cần trình duyệt
```

Chạy lại mỗi khi sửa `index.html`, thêm/đổi dịp hoặc theme. `npm test` sẽ báo đỏ nếu trang tĩnh đã cũ hoặc thiếu ảnh. Gốc site (dùng cho `og:url`, `og:image`, canonical, sitemap) lấy từ `og:url` trong `index.html` — đổi domain/tên repo thì sửa chỗ đó, 2 URL ảnh, `<link rel="canonical">` và các `url` trong JSON-LD (test sẽ báo nếu lệch) rồi build lại. Link cũ ở gốc site vẫn hoạt động, chỉ dùng ảnh xem trước chung.

## SEO

- **Trang theo dịp là trang đích cho Google.** Mỗi `o/<dịp>/` có `<title>` theo từ khóa (`Thiệp … online miễn phí — Wishora`), meta description, `<link rel="canonical">` trỏ về chính nó, JSON-LD `BreadcrumbList`, và **nội dung tĩnh ngay trong HTML**: tiêu đề `Tạo thiệp <dịp>` cùng khối "Lời chúc … hay, ý nghĩa" liệt kê toàn bộ lời chúc mẫu của dịp, nhóm theo người nhận ("… cho mẹ", "… cho đồng nghiệp"). Nút "Dùng lời chúc này" điền lời chúc vào form. Khối chỉ hiện khi form đang ở đúng dịp đó. `og:title`/`og:description` vẫn ngắn gọn vì người nhận thiệp thấy chúng trên Zalo/Facebook.
- `js/app.js` không ghi đè tiêu đề SEO của trang dịp khi chạy JS (Google đọc tiêu đề sau khi render).
- **Trang chủ**: canonical về gốc site, JSON-LD `WebSite` + `WebApplication`. Các trang `?page=…` dùng chung canonical của trang chủ. Chân trang có danh sách link tĩnh tới mọi trang dịp và nhóm "Sinh nhật theo người nhận" (vùng `occasion-links` trong `index.html`, do build sinh ra) để Google tìm thấy chúng; trang `o/birthday/` và mỗi trang theo người nhận cũng liên kết chéo tới các trang còn lại.
- **Link thiệp không được lập chỉ mục**: script đầu trang thêm `<meta name="robots" content="noindex">` và gỡ canonical khi URL có tham số thiệp (tên, lời chúc là nội dung riêng tư).
- `npm run build:pages` sinh `sitemap.xml` (trang chủ + mọi trang dịp + 10 trang sinh nhật theo người nhận) và `robots.txt`. Khai báo `<gốc site>/sitemap.xml` trong Google Search Console. `robots.txt` chỉ có tác dụng khi site nằm ở gốc domain (domain riêng). Trên `<user>.github.io/<repo>/`, Google chỉ đọc `robots.txt` ở gốc `<user>.github.io`.

## Thống kê lượt truy cập và lượt nhấn

Site dùng [GoatCounter](https://www.goatcounter.com) (không cookie, không lưu dữ liệu cá nhân; script nhúng trong `index.html`, tài khoản `hpbd.goatcounter.com` — đổi `data-goatcounter` nếu bạn dùng tài khoản khác). Lượt xem trang được đếm theo `/`, `/occasions`, `/create`, `/collections`, `/guide`, `/bulk`, `/greeting` (link thiệp không bao giờ bị ghi kèm tên hay lời chúc).

Lượt nhấn nút được đếm bằng *event* (`js/analytics.js`), xem trong GoatCounter ở bảng đường dẫn bằng cách bật hiển thị events:

| Event (đường dẫn) | Khi nào |
|---|---|
| `click/create-card/<id dịp>` | nhấn "Tạo thiệp" trên thẻ dịp (Khám phá dịp lễ, Dịp nổi bật, Sắp đến ngày đặc biệt) — đếm riêng theo từng dịp |
| `click/hero-season/<id dịp>` | nhấn nhãn dịp sắp tới ở hero trang chủ ("Giáng sinh 25/12 · Còn 4 ngày") |
| `click/create-link/<id dịp>` | nhấn "Tạo liên kết thiệp" và thiệp hợp lệ (đã có liên kết để gửi) |
| `click/share` | nhấn "Chia sẻ…" |
| `click/copy-link` | nhấn "Sao chép liên kết" |
| `click/video-download` | nhấn "Tải video về máy" |
| `click/video-export` | nhấn "Xuất video MP4 (điện thoại)" (bắt đầu tạo video) |
| `click/share-video` | nhấn "Gửi video…" |
| `click/open-card/<id dịp>` | **người nhận** nhấn nút mở thiệp (Mở món quà…) trên thiệp được gửi; xem trước trong form tạo thiệp / gửi hàng loạt không tính |
| `click/reply-card/<id dịp>` | **người nhận** nhấn nút "Gửi thiệp đáp lại" ở cuối thiệp được gửi (id dịp là dịp của thiệp vừa mở) — đo vòng lan truyền (thiệp → người tạo mới) |
| `click/make-own/<id dịp>` | **người nhận** nhấn lối phụ "Hoặc tạo thiệp cho người khác" ở cuối thiệp. *Trước đây đây là nút duy nhất ("Tạo thiệp cho người thân của bạn"), nên khi so sánh với số cũ hãy cộng cả `reply-card` và `make-own`* |
| `click/bulk-generate/<id dịp>` | nhấn "Tạo danh sách liên kết" ở trang gửi hàng loạt |
| `click/bulk-copy-all/<id dịp>`, `click/bulk-download/<id dịp>`, `click/bulk-copy-one/<id dịp>` | nhấn "Sao chép tất cả" (hai nút), "Tải CSV", hoặc "Sao chép" ở một dòng |

Event chỉ mang tên nút và id dịp (chữ, số, gạch ngang), không có tên người nhận, lời chúc hay link thiệp. Đây là số lần *nhấn* nút, không phải số lần chia sẻ/sao chép thành công. GoatCounter bỏ qua `localhost` và người dùng bật trình chặn quảng cáo, nên số liệu thấp hơn thực tế. Thêm event mới: khai báo trong `EVENTS` của `js/analytics.js` rồi gọi `track('<tên>')`.

## SEO hằng tuần (GitHub Actions + Gemini)

Workflow `.github/workflows/weekly-seo.yml` chạy 8:00 sáng thứ Hai (giờ VN), miễn phí: GitHub Actions cho repo public, Gemini API gói miễn phí.

1. `tools/marketing/weekly-seo.mjs` chọn tối đa 3 dịp còn 5–90 ngày (Google cần vài tuần để lập chỉ mục nên nội dung mùa lễ phải lên sớm). Dịp còn trong 45 ngày được làm trước, ưu tiên dịp có người nhận mới có 0–1 lời chúc; dịp xa hơn chỉ nhận phần hạn mức còn dư. Rồi nhờ Gemini viết thêm lời chúc (tối đa 3 cho mỗi người nhận, 8 mỗi dịp, 20 mỗi lần; người nhận đã có 5 lời chúc, riêng `default` 6, thì thôi thêm).
2. Lời chúc được lọc lại (emoji, hashtag, tên Wishora, không dấu, ngoài 40–300 ký tự, trùng lời chúc cũ) rồi ghi vào `js/data/messages-auto.js`. `messages.js` nối file này sau lời chúc viết tay, nên lời chúc mới hiện trên trang `o/<dịp>/` (nội dung SEO) và trong gợi ý của form.
   Cùng lần chạy, script chọn một dịp còn 5–90 ngày (dịp trong 45 ngày xét trước) đang có ít theme nhất (dưới 6) và nhờ Gemini thiết kế một theme mới cho dịp đó. Gemini chỉ trả tham số (màu, emoji, font trong danh sách, kiểu mở đầu); script kiểm tra (chữ đọc được: tương phản ≥ 4.5, màu `#rrggbb`, emoji hợp lệ, tên không trùng) rồi tự dựng cấu hình JS vào `js/data/themes-auto.js` và khối CSS vào `css/themes.css` (giữa `AUTO-THEMES:START/END`). `occasions.js` tự thêm id theme vào `themeIds` của dịp. Gu thiết kế nằm trong [`tools/marketing/theme-rules.md`](tools/marketing/theme-rules.md).
3. Workflow chạy `npm run build:pages -- --html` (ngoài trang dịp còn làm mới danh sách link tĩnh tới 6 dịp sắp đến ở `index.html`, để Google thấy ngay trang Halloween, 20/11… từ trang chủ), `npm test`, rồi mở PR (chỉ khi có lời chúc hoặc theme mới) kèm danh sách lời chúc, theme mới, số liệu GoatCounter và caption gợi ý để đăng tay cho dịp gần nhất còn 3–10 ngày. Duyệt, sửa hoặc xóa lời chúc ngay trong PR rồi merge thì site tự deploy.

Cách viết lời chúc nằm trong [`tools/marketing/message-rules.md`](tools/marketing/message-rules.md), được đưa nguyên văn vào prompt; sửa file đó để đổi giọng văn. Giọng văn của caption nằm trong [`tools/marketing/caption-style.md`](tools/marketing/caption-style.md).

**Cài đặt một lần** (repo trên GitHub):

- Settings › Secrets and variables › Actions › secret `GEMINI_API_KEY`, lấy miễn phí tại [aistudio.google.com/apikey](https://aistudio.google.com/apikey). Gói miễn phí được Google dùng dữ liệu gửi lên để cải thiện sản phẩm; ở đây chỉ gửi thông tin dịp và lời chúc mẫu vốn đã công khai.
- Settings › Actions › General › Workflow permissions › bật "Allow GitHub Actions to create and approve pull requests".
- Không bắt buộc: secret `GOATCOUNTER_TOKEN` (đưa số liệu vào PR), biến `GEMINI_MODEL` (model ưu tiên; mặc định `gemini-3.8-flash`, hết hạn mức hoặc quá tải thì tự thử `gemini-3.5-flash-lite` rồi `gemini-2.5-flash`).

Khi Gemini trục trặc (`tools/marketing/gemini.mjs`): request quá 90 giây, lỗi mạng, hết hạn mức hay quá tải thì script thử lại rồi đổi sang model kế tiếp, tổng cộng không quá 9 phút; model từ chối request (HTTP 4xx, ví dụ model mới đặt trong `GEMINI_MODEL` không nhận tham số cũ) thì đổi model ngay. Dịp, theme hay caption nào vẫn lỗi thì bị bỏ qua, phần còn lại vẫn vào PR (PR ghi rõ phần lỗi, lần chạy có cảnh báo). Không thêm được gì thì lần chạy báo lỗi, lý do hiện ngay ở trang của lần chạy (mục Annotations), không cần mở log.

Chạy tay: tab Actions › Weekly SEO › Run workflow. Thử ở máy:

```bash
node tools/marketing/weekly-seo.mjs --plan              # in kế hoạch, không gọi Gemini, không ghi file
GEMINI_API_KEY=... node tools/marketing/weekly-seo.mjs  # ghi messages-auto.js và in nội dung PR
GOATCOUNTER_TOKEN=... node tools/marketing/stats.mjs    # lượt xem, event, nguồn truy cập 7 ngày so với tuần trước
```

`tests/data.test.js` chặn lời chúc trùng, quá dài/ngắn, sai id dịp hoặc dành cho người nhận không có trong `suggestedRecipients`; `tests/marketing.test.js` kiểm tra phần chọn dịp, bộ lọc và nội dung PR.

### Video Reels/TikTok

`node tools/marketing/record-video.mjs [id…]` quay video dọc 1080×1920 (mp4, khoảng 12 giây, có tiếng chuông thật của thiệp) cảnh người nhận mở thiệp, cho các clip khai báo trong `CLIPS` ở đầu file (dịp, người nhận, lời chúc, chữ mở đầu), rồi xuất ra `marketing-out/videos/` (không commit). Cần ffmpeg có libx264 (`brew install ffmpeg`, hoặc đặt `FFMPEG_PATH`) và Chrome (`CHROME_PATH`).

`node tools/marketing/record-tutorial.mjs` quay video hướng dẫn khoảng 40 giây: gõ địa chỉ web, chọn dịp 20/10, nhập tên, chọn lời chúc gợi ý, chọn giao diện, tạo và sao chép link, rồi cảnh người nhận mở thiệp. Kết quả là `marketing-out/videos/huong-dan-20-10.mp4`. Chữ trên video, tên người nhận và giao diện là các hằng số ở đầu file. Script cần ffmpeg và Chrome giống như trên.

## Giới hạn

- **URL dài**: lời chúc dài → link dài; có cảnh báo > 1.800 ký tự, một số app chat có thể cắt link.
- **Ai có link đều xem được**, không thể thu hồi hay sửa thiệp đã gửi.
- **Metadata mạng xã hội chỉ riêng theo dịp, không riêng theo từng thiệp**: ảnh/tiêu đề xem trước là của dịp (ví dụ Tết, 20/10), không có tên người nhận hay lời chúc. Muốn theo từng thiệp cần edge function (Cloudflare Workers/Netlify Edge) — chưa làm.
- Nhạc nền chỉ có cho dịp sinh nhật.
- Gửi hàng loạt: tối đa 500 người mỗi lần, chưa có logo cửa hàng (chỉ có tên ở ô Người gửi), chưa lưu bản nháp (đóng trang là mất danh sách); mẫu có `{tên}` thay nguyên văn theo cách bạn gõ trong danh sách ("Chị Lan" ra "Chị Lan", kể cả chữ hoa). Video MP4 chưa vẽ dòng "Từ …" của người gửi.
- Video: lời chúc quá dài sẽ được thu nhỏ chữ (tối thiểu 10px) rồi cắt bằng "…"; tạo video mất dưới 1–3 giây trên máy tính, có thể lâu hơn trên điện thoại cũ; cần trình duyệt có WebCodecs.
- Ngày âm lịch chỉ có trong khoảng đã xác minh (xem trên); không có mã QR; `og:url`/`og:image`/canonical đang trỏ domain GitHub Pages hiện tại.
- Hình minh họa dùng emoji + CSS (không tải ảnh ngoài); hiển thị emoji phụ thuộc hệ điều hành.
