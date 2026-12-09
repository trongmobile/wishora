/**
 * Trang sinh nhật theo người nhận: o/sinh-nhat-me/, o/sinh-nhat-bo/… (SINH RA bởi `npm run build:pages`, xem README).
 * Người tìm "lời chúc sinh nhật + đối tượng" quanh năm, không theo mùa như dịp lễ, nên mỗi đối tượng có một trang riêng.
 *
 * QUY TẮC: mỗi trang phải có lời chúc, phần mở đầu và mẹo viết RIÊNG, viết cho đúng người nhận (xưng hô, giọng, tình huống),
 * không phải bản sao của trang khác với tên đối tượng bị thay — nếu không Google coi là trang mỏng. tests/data.test.js chặn
 * lời chúc trùng/gần trùng giữa các trang và trùng với lời chúc sinh nhật chung.
 *
 * Lời chúc ở đây KHÔNG nằm trong messages.js: trang o/birthday/ liệt kê toàn bộ lời chúc của dịp sinh nhật, đặt chung sẽ lặp nội dung.
 * Giọng văn theo tools/marketing/message-rules.md (không emoji, không hashtag, không nhắc tiền/quà, xưng hô đúng người nhận).
 *
 * Trường:
 *   slug         thư mục o/<slug>/ (ổn định, đi vào URL và sitemap — không đổi sau khi phát hành)
 *   relation     id trong RELATIONS (js/data/messages.js) và nằm trong suggestedRecipients của dịp birthday; form chọn sẵn mối quan hệ này
 *   who          cách gọi người nhận giữa câu: "thiệp sinh nhật cho <who>"
 *   name         tên ngắn của trang (breadcrumb, ảnh OG, og:title)
 *   seoTitle / seoDescription   <title> và meta description cho Google
 *   cover        { glyph, theme } minh họa ảnh OG (theme sinh nhật có sẵn)
 *   intro        các đoạn mở đầu
 *   groups       [{ title, wishes[] }] — lời chúc nhóm theo giọng/tình huống
 *   tips         { title, items[] } — gợi ý cách viết
 */
export const BIRTHDAY_AUDIENCES = Object.freeze([
  {
    slug: 'sinh-nhat-me',
    relation: 'mother',
    who: 'mẹ',
    name: 'Sinh nhật mẹ',
    seoTitle: 'Lời chúc sinh nhật cho mẹ hay, xúc động + thiệp online — Wishora',
    seoDescription:
      'Lời chúc sinh nhật cho mẹ xúc động, ngắn gọn và vui tươi để con gửi trọn tình thương. Tạo thiệp sinh nhật cho mẹ online miễn phí, gửi bằng một link qua Zalo, Messenger.',
    cover: { glyph: '🌷', theme: 'floral' },
    intro: [
      'Sinh nhật mẹ là dịp để con nói những điều ngày thường vẫn ngại nói. Một lời chúc không cần cầu kỳ, chỉ cần có một chi tiết thật của riêng mẹ: món canh mẹ hay nấu, thói quen gọi điện hỏi con ăn cơm chưa, hay mái tóc đã thêm vài sợi bạc.',
      'Các lời chúc dưới đây chia theo tâm trạng: xúc động khi con muốn tri ân, ngắn gọn cho tin nhắn buổi sáng, và vui tươi cho người mẹ thích đùa. Chọn một câu, đổi vài chi tiết cho đúng với mẹ rồi gửi thiệp bằng một đường link.',
    ],
    groups: [
      {
        title: 'Lời chúc sinh nhật mẹ xúc động',
        wishes: [
          'Mẹ ơi, năm nào đến sinh nhật mẹ con cũng thấy mình còn nợ mẹ nhiều lắm. Nợ những đêm mẹ thức canh con sốt, nợ những bữa cơm mẹ nhường phần ngon. Con chưa trả hết được, nhưng con hứa sẽ về ăn cơm với mẹ nhiều hơn. Chúc mẹ tuổi mới thật khỏe.',
          'Hôm nay con muốn nói điều con ít khi dám nói: con thương mẹ. Cảm ơn mẹ vì đã dạy con biết sống tử tế mà không cần giảng giải nhiều lời. Chúc mừng sinh nhật mẹ, mong mẹ luôn bình yên và được quây quần bên con cháu.',
          'Tóc mẹ đã thêm nhiều sợi bạc, và mỗi sợi bạc ấy là một lần mẹ lo cho con. Sinh nhật này con chỉ xin mẹ một điều: hãy thương mình nhiều hơn một chút. Con chúc mẹ khỏe mạnh, ăn ngon ngủ yên và luôn mỉm cười.',
          'Con đi xa mới hiểu, thứ nhớ nhất không phải món ăn hay căn nhà, mà là tiếng mẹ gọi con về ăn cơm. Chúc mừng sinh nhật mẹ. Con sẽ cố gắng thật tốt để mẹ yên lòng, và cuối tuần này con sẽ gọi cho mẹ lâu hơn mọi khi.',
          'Mẹ là người đầu tiên tin con khi cả thế giới còn nghi ngờ. Nhờ có mẹ, con dám mơ lớn và không sợ vấp ngã. Nhân ngày sinh nhật, con chúc mẹ mọi yêu thương mẹ từng dành cho con sẽ quay về với mẹ nhân đôi.',
        ],
      },
      {
        title: 'Lời chúc sinh nhật mẹ ngắn gọn, dễ gửi',
        wishes: [
          'Chúc mừng sinh nhật mẹ yêu! Tuổi mới mẹ nhớ ăn đúng bữa, ngủ đủ giấc và đừng lo cho con nhiều quá nhé.',
          'Sinh nhật vui vẻ mẹ ơi! Con chúc mẹ năm nay có thật nhiều ngày nắng đẹp và thật ít những lúc phải bận lòng.',
          'Con chúc mẹ sinh nhật bình an. Mẹ khỏe thì cả nhà mới vui, nên việc đầu tiên của tuổi mới là mẹ nhớ đi khám sức khỏe nhé.',
          'Gửi mẹ một cái ôm thật chặt nhân ngày sinh nhật. Mẹ cứ vui, cứ khỏe, phần còn lại để con lo.',
          'Chúc mẹ tuổi mới trẻ trung, rạng rỡ và luôn là cô gái đẹp nhất trong lòng con.',
        ],
      },
      {
        title: 'Lời chúc sinh nhật mẹ vui tươi, dí dỏm',
        wishes: [
          'Chúc mừng sinh nhật mẹ, người phụ nữ trẻ mãi không già! Con biết mẹ sẽ bảo đừng mua sắm tốn kém, nhưng năm nay con vẫn làm, mẹ đừng cằn nhằn nhé. Yêu mẹ nhiều!',
          'Mẹ ơi, tuổi mới mẹ đừng đếm số nến nữa, cứ đếm số lần con gọi về mỗi tuần là đủ. Chúc mẹ sinh nhật thật vui và ăn bánh kem thật nhiều.',
          'Sinh nhật mẹ năm nay con xin phép rửa bát thay mẹ cả ngày, đó là phần thưởng đầu tiên. Phần thứ hai là lời chúc: mẹ luôn khỏe, luôn đẹp và luôn là bà hoàng của cả nhà.',
          'Chúc mẹ tuổi mới bớt nói "mẹ không sao" và nói nhiều hơn "mẹ muốn thế này". Hôm nay mẹ là nhân vật chính, cả nhà xin nghe lệnh mẹ!',
        ],
      },
    ],
    tips: {
      title: 'Viết gì vào thiệp sinh nhật cho mẹ?',
      items: [
        'Nhắc một chi tiết có thật: món mẹ hay nấu, lần mẹ đón con trong mưa. Một kỷ niệm nhỏ chạm lòng hơn mười câu chúc chung chung.',
        'Đặt sức khỏe lên đầu. Với mẹ, câu "mẹ khỏe là con yên tâm" thường làm mẹ vui hơn mọi lời mỹ miều.',
        'Xưng hô theo thói quen của nhà bạn (mẹ, má, mạ, u). Chỉ cần sửa đúng từ đó trong lời chúc.',
        'Gửi vào buổi sáng, rồi gọi điện hoặc nhắn thêm một câu. Nhiều mẹ chưa quen bấm vào link, hãy dặn mẹ bấm nút mở thiệp.',
      ],
    },
  },
  {
    slug: 'sinh-nhat-bo',
    relation: 'father',
    who: 'bố',
    name: 'Sinh nhật bố',
    seoTitle: 'Lời chúc sinh nhật cho bố, ba hay, ý nghĩa + thiệp online — Wishora',
    seoDescription:
      'Lời chúc sinh nhật cho bố (ba) xúc động, ngắn gọn và dí dỏm cho người con kiệm lời. Tạo thiệp sinh nhật cho bố online miễn phí, gửi một link là xong, không cần đăng ký.',
    cover: { glyph: '👔', theme: 'gold' },
    intro: [
      'Sinh nhật bố thường lặng lẽ hơn sinh nhật mẹ. Bố hay bảo "có gì đâu mà làm to", còn người con thì vốn ít khi nói thương. Chính vì thế, một lời chúc đúng lúc lại càng đáng quý với bố.',
      'Các lời chúc dưới đây chia làm ba kiểu: xúc động cho con muốn bày tỏ, ngắn gọn cho người con kiệm lời, và dí dỏm cho người bố thích đùa. Chọn câu hợp nhất, đổi "bố" thành "ba", "tía" hay "cha" cho đúng giọng nhà bạn rồi gửi thiệp qua một đường link.',
    ],
    groups: [
      {
        title: 'Lời chúc sinh nhật bố xúc động',
        wishes: [
          'Bố ít khi nói thương con, nhưng nhìn đôi bàn tay chai sạn của bố là con hiểu tất cả. Sinh nhật hôm nay, con muốn nói thay bố: con biết ơn bố rất nhiều. Chúc bố luôn khỏe và có thêm thời gian nghỉ ngơi sau bao năm vất vả.',
          'Ngày bé con nghĩ bố là người mạnh nhất thế giới. Lớn lên con mới hiểu bố đã âm thầm gồng gánh bao nhiêu điều để con được bình yên. Chúc mừng sinh nhật bố, tuổi mới bố hãy sống nhẹ nhàng hơn nhé.',
          'Con học được từ bố cách sống ngay thẳng và không bỏ cuộc, những điều không có trong sách nào. Sinh nhật bố, con chúc bố sức khỏe dồi dào, và mong bố tự hào về người con đã lớn lên từ đôi vai của bố.',
          'Có những điều bố không nói thành lời, nhưng ánh mắt bố mỗi lần con về nhà đã nói rất nhiều. Cảm ơn bố đã luôn là điểm tựa cho con. Chúc bố sinh nhật vui, tuổi mới thêm khỏe, thêm an nhiên.',
          'Mái tóc bố đã bạc theo năm tháng, nhưng trong lòng con bố vẫn là người hùng như ngày nào. Chúc bố một sinh nhật ấm cúng bên gia đình, và đủ bình yên để cười thật nhiều.',
        ],
      },
      {
        title: 'Lời chúc sinh nhật ba ngắn gọn',
        wishes: [
          'Chúc mừng sinh nhật ba! Tuổi mới ba nhớ uống nước đủ, đi bộ mỗi sáng và đừng thức khuya xem bóng đá nhé.',
          'Con chúc ba sinh nhật vui vẻ, khỏe mạnh và luôn bình an. Có ba là con yên tâm nhất.',
          'Sinh nhật ba, con không có nhiều lời hoa mỹ, chỉ xin chúc ba khỏe, vui và mãi là chỗ dựa của cả nhà.',
          'Ba ơi, cảm ơn ba vì đã luôn tin con. Chúc ba tuổi mới thật nhiều niềm vui và những buổi cà phê sáng thảnh thơi.',
          'Chúc bố sinh nhật vui vẻ! Con hứa cuối tuần này sẽ về ngồi nghe bố kể chuyện ngày xưa.',
        ],
      },
      {
        title: 'Lời chúc sinh nhật bố vui, dí dỏm',
        wishes: [
          'Chúc mừng sinh nhật bố, người đàn ông phong độ nhất nhà! Tuổi mới bố cứ tha hồ đi câu, uống trà, còn mấy chuyện điện thoại trục trặc cứ gọi con, con sửa miễn phí.',
          'Sinh nhật bố năm nay con xin hứa không cãi bố về chuyện đội bóng nào hay hơn, ít nhất là trong một ngày. Chúc bố khỏe, vui và luôn thắng khi chơi cờ.',
          'Bố ơi, bố không già, bố chỉ là phiên bản nâng cấp của năm ngoái thôi! Chúc bố sinh nhật vui, tuổi mới khỏe re và luôn là người kể chuyện hay nhất trong mọi bữa cơm gia đình.',
          'Chúc ba tuổi mới thêm một chút tóc đen, bớt một chút mệt mỏi, và vẫn giữ nguyên điệu cười làm cả nhà ấm lòng.',
        ],
      },
    ],
    tips: {
      title: 'Viết gì vào thiệp sinh nhật cho bố?',
      items: [
        'Bố ít nói thương con nên lời chúc ngắn, thật và có một kỷ niệm riêng thường làm bố xúc động hơn một đoạn văn dài.',
        'Nếu bố hay đùa, thêm một câu về sở thích của bố (câu cá, bóng đá, cờ tướng) để bố vui và nhớ lâu.',
        'Dùng đúng cách gọi quen thuộc: bố, ba, tía hay cha. Đổi một từ trong lời chúc là đủ.',
        'Chúc sức khỏe nhưng đừng giáo huấn. Một câu "con sẽ về thăm bố" có giá trị hơn mọi lời dặn dò.',
      ],
    },
  },
  {
    slug: 'sinh-nhat-vo',
    relation: 'wife',
    who: 'vợ',
    name: 'Sinh nhật vợ',
    seoTitle: 'Lời chúc sinh nhật cho vợ ngọt ngào, ý nghĩa + thiệp online — Wishora',
    seoDescription:
      'Lời chúc sinh nhật vợ ngọt ngào, ngắn gọn và hài hước để chồng gửi nửa kia. Tạo thiệp sinh nhật cho vợ online miễn phí, gửi bằng một link riêng tư qua Zalo, Messenger.',
    cover: { glyph: '🥂', theme: 'rose-champagne' },
    intro: [
      'Sinh nhật vợ là dịp để người chồng nói điều ngày thường mải lo cơm áo mà quên nói: cảm ơn và yêu. Một lời chúc không cần bay bổng, chỉ cần cụ thể và đến đúng lúc.',
      'Lời chúc sinh nhật vợ dưới đây theo ba giọng: ngọt ngào khi muốn làm vợ cảm động, ngắn gọn để nhắn ngay buổi sáng, và hài hước nếu hai vợ chồng vẫn hay đùa với nhau. Chọn một câu rồi thêm một chi tiết chỉ hai người hiểu.',
    ],
    groups: [
      {
        title: 'Lời chúc sinh nhật vợ ngọt ngào',
        wishes: [
          'Chúc mừng sinh nhật vợ yêu! Cảm ơn em đã chọn đi cùng anh qua những ngày vui và cả những ngày khó. Có em, căn nhà mới thật sự là nhà. Anh chúc em tuổi mới luôn rạng rỡ và được yêu chiều.',
          'Sinh nhật em, anh không hứa những điều lớn lao. Anh chỉ hứa sẽ nhớ nghe em kể chuyện, sẽ rửa bát khi em mệt và sẽ yêu em nhiều hơn hôm qua một chút. Chúc em tuổi mới thật hạnh phúc.',
          'Mỗi năm thêm một tuổi, em lại đẹp theo một cách khác mà anh luôn nhìn thấy. Cảm ơn em đã chăm sóc gia đình mình bằng cả trái tim. Chúc vợ yêu của anh sinh nhật bình yên và ngập tràn nụ cười.',
          'Anh thường vụng về khi nói lời yêu, nhưng hôm nay anh muốn nói thật rõ: anh biết ơn em vì tất cả. Chúc em tuổi mới khỏe mạnh, nhẹ lòng và luôn là người anh tự hào nhất.',
          'Em là người hiểu anh nhất, ngay cả những lúc anh không nói ra. Nhân sinh nhật em, anh chúc em mọi dự định trong năm tới đều thành hiện thực, và anh sẽ ở bên cạnh để cùng em đi hết.',
        ],
      },
      {
        title: 'Lời chúc sinh nhật vợ ngắn gọn, dễ thương',
        wishes: [
          'Chúc mừng sinh nhật vợ yêu! Hôm nay em là công chúa, anh xin làm người phục vụ cả ngày.',
          'Sinh nhật vui vẻ nhé bà xã. Tuổi mới em cứ xinh, cứ vui, còn lo toan để anh chia bớt.',
          'Anh yêu em hôm qua, hôm nay và mãi về sau. Chúc em một sinh nhật thật đáng nhớ.',
          'Gửi em cái ôm thật chặt và một lời chúc nhỏ: mong mỗi ngày của em đều nhẹ nhàng như buổi sáng cuối tuần.',
        ],
      },
      {
        title: 'Lời chúc sinh nhật vợ hài hước',
        wishes: [
          'Chúc mừng sinh nhật bà xã! Anh xin tuyên bố hôm nay em có quyền chọn món ăn, chọn phim và cả lúc anh được xem bóng đá. Tuổi mới em cứ tự nhiên ra lệnh nhé.',
          'Mỗi năm em thêm một tuổi nhưng anh thấy em càng đáng yêu, chắc em được thiên nhiên ưu ái đặc biệt. Chúc vợ yêu sinh nhật vui, trẻ mãi không già.',
          'Anh đã chuẩn bị sẵn một danh sách những điều em thích để làm trong ngày hôm nay, và mục đầu tiên là không bắt em nấu cơm. Chúc mừng sinh nhật vợ!',
          'Chúc em tuổi mới vẫn còn thương anh dù anh hay quên đồ trong nhà. Anh sẽ cố gắng bớt quên, nhưng không hứa chắc đâu nhé. Sinh nhật vui vẻ vợ ơi!',
        ],
      },
    ],
    tips: {
      title: 'Viết gì vào thiệp sinh nhật cho vợ?',
      items: [
        'Nói một việc cụ thể vợ đã làm khiến bạn biết ơn: bữa cơm hôm bạn ốm, chiếc đèn chờ cửa khi bạn về muộn. Cụ thể luôn thuyết phục hơn khen chung chung.',
        'Vợ thường nhớ lời hứa lâu hơn nhớ quà. Hứa một việc nhỏ làm được ngay trong tuần và nhớ giữ lời.',
        'Đừng chỉ chúc xinh đẹp. Hãy chúc cả điều vợ đang cố gắng: sức khỏe, công việc, thời gian dành cho bản thân.',
        'Gửi riêng trong tin nhắn thay vì đăng lên nhóm chung, và đừng quên điền tên bạn ở ô "Người gửi" để thiệp có chữ ký của bạn.',
      ],
    },
  },
  {
    slug: 'sinh-nhat-chong',
    relation: 'husband',
    who: 'chồng',
    name: 'Sinh nhật chồng',
    seoTitle: 'Lời chúc sinh nhật cho chồng yêu, ý nghĩa + thiệp online — Wishora',
    seoDescription:
      'Lời chúc sinh nhật chồng chân thành, ngắn gọn và hài hước để vợ gửi ông xã. Tạo thiệp sinh nhật cho chồng online miễn phí, gửi bằng một link, không cần tài khoản.',
    cover: { glyph: '🌊', theme: 'ocean-splash' },
    intro: [
      'Chồng thường không đòi hỏi gì vào ngày sinh nhật, nên một lời chúc chân thành của vợ lại càng có sức nặng. Anh ấy có thể ngại nói ra, nhưng chắc chắn sẽ đọc đi đọc lại.',
      'Các lời chúc sinh nhật chồng dưới đây chia thành lời ý nghĩa khi vợ muốn bày tỏ, lời ngắn gọn cho một buổi sáng bận rộn, và lời hài hước cho những cặp đôi hay trêu nhau. Chọn một câu, sửa cho đúng với anh ấy rồi gửi thiệp bằng một đường link.',
    ],
    groups: [
      {
        title: 'Lời chúc sinh nhật chồng ý nghĩa',
        wishes: [
          'Chúc mừng sinh nhật chồng yêu! Cảm ơn anh đã luôn là bờ vai để em dựa vào mỗi khi mệt mỏi. Có anh, em thấy cuộc sống này vững vàng hơn rất nhiều. Em chúc anh tuổi mới thật nhiều sức khỏe và niềm vui.',
          'Anh ơi, em biết anh lo cho gia đình mình nhiều hơn lo cho bản thân. Sinh nhật này em chỉ mong anh nghỉ ngơi một chút và để em chăm anh. Chúc anh khỏe mạnh, bình an và mọi dự định đều thuận lợi.',
          'Nhìn lại một năm đã qua, em thấy mình may mắn vì có anh bên cạnh. Cảm ơn anh vì sự kiên nhẫn và những cái nắm tay lúc khó khăn. Chúc anh sinh nhật hạnh phúc, em sẽ luôn đồng hành cùng anh.',
          'Anh không phải người hoàn hảo, nhưng anh là người hoàn hảo nhất với em. Sinh nhật anh, em chúc anh luôn giữ được nụ cười và niềm tin như ngày đầu mình gặp nhau.',
          'Anh là chỗ dựa của cả nhà và là người em tin tưởng nhất. Chúc anh tuổi mới thuận buồm xuôi gió, công việc suôn sẻ và luôn có em ở phía sau cổ vũ.',
        ],
      },
      {
        title: 'Lời chúc sinh nhật chồng ngắn gọn',
        wishes: [
          'Chúc mừng sinh nhật chồng yêu của em. Tuổi mới anh nhớ ăn uống đúng giờ và đừng làm việc quá sức nhé.',
          'Sinh nhật vui vẻ anh yêu! Có anh bên cạnh là điều tuyệt vời nhất của em mỗi ngày.',
          'Em chúc anh tuổi mới bình an, thành công và luôn là người đàn ông em tự hào.',
          'Hôm nay anh được nghỉ lo toan một ngày. Chúc anh sinh nhật thật thảnh thơi, em sẽ lo phần còn lại.',
        ],
      },
      {
        title: 'Lời chúc sinh nhật chồng hài hước',
        wishes: [
          'Chúc mừng sinh nhật ông xã! Tuổi mới em mong anh nhớ ngày kỷ niệm của mình mà không cần nhắc, nhớ tắt đèn khi ra khỏi phòng và nhớ rằng em yêu anh nhiều lắm.',
          'Anh thêm một tuổi nhưng em vẫn thấy anh như chàng trai năm nào, chỉ là bụng to hơn một chút thôi. Chúc anh sinh nhật vui, khỏe và tập thể thao đều đặn nhé!',
          'Sinh nhật anh, em tặng anh lời chúc đặc biệt: cho phép anh chơi game thêm một tiếng, thời gian còn lại dành cho em. Chúc ông xã vui vẻ!',
          'Chúc anh tuổi mới ngủ ngáy ít đi, ăn nhiều rau hơn và luôn thương em đủ để chịu nghe em kể chuyện công ty. Yêu anh!',
        ],
      },
    ],
    tips: {
      title: 'Viết gì vào thiệp sinh nhật cho chồng?',
      items: [
        'Chồng thường ít nói cảm xúc nhưng rất nhớ lời ghi nhận. Cảm ơn thẳng một việc anh đã làm cho gia đình.',
        'Đặt sức khỏe lên trước công việc: nhiều anh áp lực mà ít khi kể, một câu quan tâm đúng lúc đáng giá hơn lời khen.',
        'Muốn đùa thì đùa về thói quen dễ thương của anh (quên chìa khóa, mê game) rồi chốt bằng một câu thật lòng.',
        'Gửi thiệp trước giờ anh đi làm để anh mở ra giữa ngày bận rộn, và nhớ điền tên bạn ở ô "Người gửi".',
      ],
    },
  },
  {
    slug: 'sinh-nhat-nguoi-yeu',
    relation: 'lover',
    who: 'người yêu',
    name: 'Sinh nhật người yêu',
    seoTitle: 'Lời chúc sinh nhật người yêu lãng mạn, dễ thương + thiệp online — Wishora',
    seoDescription:
      'Lời chúc sinh nhật người yêu lãng mạn: anh gửi bạn gái, em gửi bạn trai, và câu ngắn cho cặp đôi mới quen. Tạo thiệp sinh nhật cho người yêu online miễn phí, gửi bằng một link.',
    cover: { glyph: '💖', theme: 'rose' },
    intro: [
      'Với người yêu, lời chúc sinh nhật vừa là lời chúc vừa là một lời tỏ tình mới mỗi năm. Dù anh gửi em hay em gửi anh, điều quan trọng là nghe đúng giọng của hai người, không phải một câu mẫu nghe ở đâu cũng giống nhau.',
      'Bên dưới có lời chúc anh gửi bạn gái, em gửi bạn trai và vài câu ngắn trung tính cho cặp đôi còn mới quen. Mỗi câu đều có thể đổi thành cách gọi thân mật riêng của hai bạn trước khi gửi thiệp.',
    ],
    groups: [
      {
        title: 'Lời chúc sinh nhật anh gửi bạn gái',
        wishes: [
          'Chúc mừng sinh nhật em, người con gái làm anh muốn trở thành phiên bản tốt hơn mỗi ngày. Cảm ơn em đã xuất hiện trong cuộc đời anh. Tuổi mới anh mong em luôn cười thật tươi, và anh sẽ cố gắng là lý do cho nụ cười ấy.',
          'Sinh nhật em, anh ước mình có phép màu để dừng thời gian ở những khoảnh khắc mình bên nhau. Chúc em tuổi mới bình yên, xinh đẹp, và nhớ rằng luôn có anh ở phía sau em.',
          'Anh không giỏi nói lời hoa mỹ, nhưng anh biết chắc một điều: anh muốn cùng em đón thật nhiều sinh nhật nữa. Chúc người anh thương tuổi mới thật hạnh phúc.',
          'Cảm ơn em vì đã kiên nhẫn với anh, vì những tin nhắn ngày bận và những cái ôm khi anh mệt. Sinh nhật vui vẻ nhé em yêu, hôm nay anh chỉ muốn nhìn em cười.',
          'Chúc mừng sinh nhật em! Mong năm nay mọi điều em ước đều thành thật, kể cả điều em chưa dám nói với ai.',
        ],
      },
      {
        title: 'Lời chúc sinh nhật em gửi bạn trai',
        wishes: [
          'Chúc mừng sinh nhật anh yêu! Cảm ơn anh đã luôn dịu dàng và kiên nhẫn với em. Em mong tuổi mới của anh nhiều sức khỏe, nhiều thành công, và vẫn còn nhiều thời gian dành cho em.',
          'Sinh nhật anh, em chỉ muốn nói là em thương anh nhiều hơn anh nghĩ. Chúc anh một ngày thật vui, và mọi áp lực trong công việc cứ để em cùng anh chia sẻ.',
          'Anh là người khiến những ngày bình thường của em trở nên đặc biệt. Nhân ngày sinh nhật, em chúc anh bình an, thuận lợi và luôn giữ nụ cười ấm áp ấy.',
          'Em không cần anh hoàn hảo, em chỉ cần là anh. Chúc mừng sinh nhật người em thương, mình cùng nhau đi thật xa nhé.',
        ],
      },
      {
        title: 'Lời chúc sinh nhật người thương ngắn gọn',
        wishes: [
          'Chúc mừng sinh nhật người thương của mình. Cảm ơn vì đã ở đây, và vì mỗi ngày bên bạn đều là một ngày đáng nhớ.',
          'Sinh nhật vui vẻ nhé người thương! Tuổi mới mong bạn khỏe, vui, và luôn biết rằng có mình ở đây.',
          'Thêm một tuổi mới, mình lại thương bạn thêm một chút. Chúc bạn một ngày thật ngọt ngào.',
          'Chỉ cần có bạn là mọi ngày thường đều thành ngày lễ. Chúc mừng sinh nhật, mình cùng ăn bánh kem nhé.',
        ],
      },
    ],
    tips: {
      title: 'Viết gì vào thiệp sinh nhật cho người yêu?',
      items: [
        'Nhắc lại khoảnh khắc hai bạn gặp nhau hoặc một câu nói chỉ hai người hiểu. Thiệp sẽ thành của riêng hai bạn.',
        'Mới yêu thì viết ngắn và chân thành; lời chúc quá dài dễ khiến người nhận ngượng. Yêu lâu rồi thì cứ thoải mái kể kỷ niệm.',
        'Yêu xa thì nói rõ ngày hai bạn sẽ gặp nhau tiếp theo. Một mốc cụ thể làm lời chúc ấm hơn rất nhiều.',
        'Gửi đúng 0 giờ ngày sinh nhật để là người chúc đầu tiên, rồi nhắn thêm vào buổi sáng. Mẹo nhỏ nhưng nhiều người nhớ mãi.',
      ],
    },
  },
  {
    slug: 'sinh-nhat-ban-than',
    relation: 'bestfriend',
    who: 'bạn thân',
    name: 'Sinh nhật bạn thân',
    seoTitle: 'Lời chúc sinh nhật bạn thân hay, hài hước, cảm động + thiệp — Wishora',
    seoDescription:
      'Lời chúc sinh nhật bạn thân cảm động, hài hước kiểu tao – mày và cho bạn ở xa. Tạo thiệp sinh nhật cho bạn thân online miễn phí, gửi một link qua Zalo, Messenger, không cần đăng ký.',
    cover: { glyph: '🌅', theme: 'sunset-beach' },
    intro: [
      'Với bạn thân, câu đùa chỉ hai người hiểu thường đáng giá hơn một lời chúc đẹp. Nhưng cũng có những lúc bạn muốn nói thật, vì chẳng ai chứng kiến bạn lớn lên nhiều như người ấy. Lời chúc tốt nhất là lời có cả hai: một câu làm cười và một câu làm nhớ.',
      'Dưới đây là lời chúc sinh nhật bạn thân theo ba tình huống: cảm động khi muốn nói thật, hài hước kiểu tao – mày, và dành cho người bạn đang ở xa. Chọn một câu, đổi đại từ cho đúng với cách hai bạn gọi nhau rồi gửi thiệp.',
    ],
    groups: [
      {
        title: 'Lời chúc sinh nhật bạn thân cảm động',
        wishes: [
          'Chúc mừng sinh nhật bạn thân của mình! Cảm ơn cậu vì đã ở cạnh mình qua những lúc mình tệ nhất mà không hề phán xét. Mong tuổi mới của cậu nhẹ nhàng, và mình sẽ luôn là người đầu tiên cậu gọi khi cần.',
          'Có những người bạn đi qua đời mình rồi thôi, còn cậu thì ở lại. Cảm ơn cậu vì điều đó. Chúc mừng sinh nhật, mong cậu luôn nhận được tình thương xứng đáng với những gì cậu đã cho đi.',
          'Nhớ lần mình khóc vì chuyện nhỏ, cậu ngồi nghe suốt đêm mà không nói gì cả. Từ đó mình biết thế nào là bạn thân. Chúc cậu sinh nhật bình yên, mọi điều cậu mong sẽ về với cậu.',
          'Mình và cậu có thể không gặp nhau mỗi ngày, nhưng khoảng cách chưa bao giờ làm mình thương cậu ít đi. Chúc mừng sinh nhật, hẹn sớm gặp để mình kể cậu nghe vô số chuyện chưa kể.',
        ],
      },
      {
        title: 'Lời chúc sinh nhật bạn thân hài hước (kiểu tao – mày)',
        wishes: [
          'Chúc mừng sinh nhật người bạn thân nhất quả đất! Thêm một tuổi là thêm một lần tao bị mày kéo đi ăn lẩu. Chúc mày tuổi mới xinh hơn, vui hơn và bớt nhắn tin lúc nửa đêm.',
          'Sinh nhật mày, tao quyết định không nhắc tuổi mày, vì tao cũng bằng tuổi mày và tao sợ. Chúc mày vui, khỏe, và tiếp tục là người bạn dở hơi dễ thương nhất của tao.',
          'Tuổi mới chúc mày yêu đời như hồi cấp ba, ăn hoài không béo như hồi mười tám và đừng quên trả tao cái áo mượn từ năm ngoái nha. Sinh nhật vui!',
          'Hôm nay mày được phép làm nhân vật chính, tao xin làm khán giả nhiệt tình nhất. Chúc mày sinh nhật thật vui, bạn bè thật thương và deadline thật ít.',
          'Cảm ơn mày vì đã chứng kiến mọi chuyện xấu hổ nhất đời tao mà chưa bao giờ đem ra kể lại. Chúc mừng sinh nhật, giờ đi ăn bánh kem thôi!',
        ],
      },
      {
        title: 'Lời chúc sinh nhật bạn thân ở xa',
        wishes: [
          'Dù cách nhau bao nhiêu cây số, sinh nhật cậu mình vẫn nhớ. Chúc cậu tuổi mới khỏe mạnh, vui vẻ và đừng quên là mình luôn ở đây, chỉ cách một cuộc gọi video thôi.',
          'Sinh nhật cậu mà mình không ở bên cạnh được, tiếc ghê. Nhưng mình gửi cậu thiệp này như một cái ôm từ xa. Chúc cậu ngày hôm nay thật ngọt ngào, hẹn gặp nhau sớm nhé.',
          'Thời gian và khoảng cách làm nhiều thứ đổi thay, riêng tình bạn của mình thì không. Chúc mừng sinh nhật bạn thân, mong chúng mình sớm có dịp ngồi lại như xưa.',
          'Chúc cậu tuổi mới thật nhiều niềm vui ở nơi cậu đang sống, và thật nhiều lý do để mình bay đến thăm cậu. Sinh nhật vui vẻ!',
        ],
      },
    ],
    tips: {
      title: 'Viết gì vào thiệp sinh nhật cho bạn thân?',
      items: [
        'Nhắc một kỷ niệm "xấu hổ" chung của hai bạn. Chuyện chỉ hai người hiểu luôn buồn cười hơn mọi câu đùa có sẵn.',
        'Đừng quên chen một câu thật lòng ở cuối. Câu đùa làm người ta cười, câu thật lòng làm người ta nhớ.',
        'Xưng hô theo cách hai bạn vẫn gọi nhau: tao – mày, cậu – tớ, bà – tui. Chỉ cần đổi đại từ trong lời chúc.',
        'Gửi vào 0 giờ hoặc buổi sáng, kèm một tấm ảnh chung trong tin nhắn đi cùng thiệp.',
      ],
    },
  },
  {
    slug: 'sinh-nhat-sep',
    relation: 'boss',
    who: 'sếp',
    name: 'Sinh nhật sếp',
    seoTitle: 'Lời chúc sinh nhật sếp lịch sự, tinh tế + thiệp online — Wishora',
    seoDescription:
      'Lời chúc sinh nhật sếp trang trọng, thân tình và từ cả nhóm, lịch sự mà không sáo rỗng. Tạo thiệp sinh nhật cho sếp online miễn phí, gửi bằng một link gọn gàng qua Zalo, email.',
    cover: { glyph: '🏆', theme: 'paper-minimal' },
    intro: [
      'Chúc sinh nhật sếp là việc dễ làm vụng: quá thân thì thiếu chừng mực, quá khuôn mẫu thì nghe như copy từ nhóm chat. Sếp thường nhận rất nhiều lời chúc trong ngày, nên một câu lịch sự, có chi tiết thật sẽ được nhớ lâu hơn.',
      'Các lời chúc dưới đây chia theo ba hoàn cảnh: trang trọng khi gửi riêng, thân tình khi sếp gần gũi với nhân viên, và lời chúc thay mặt cả nhóm. Chọn câu hợp với văn hóa công ty của bạn, rồi gửi thiệp bằng một đường link gọn gàng.',
    ],
    groups: [
      {
        title: 'Lời chúc sinh nhật sếp trang trọng',
        wishes: [
          'Nhân dịp sinh nhật sếp, em kính chúc sếp luôn mạnh khỏe, hạnh phúc và gặt hái nhiều thành công trong năm mới. Cảm ơn sếp đã luôn tin tưởng và tạo điều kiện để em phát triển.',
          'Em xin gửi đến sếp lời chúc sinh nhật chân thành nhất. Kính chúc sếp tuổi mới dồi dào sức khỏe, mọi kế hoạch đều thuận lợi và gia đình luôn bình an.',
          'Chúc mừng sinh nhật sếp. Em biết ơn những bài học về công việc và cách sống mà sếp đã chia sẻ. Kính chúc sếp luôn vững vàng dẫn dắt cả đội và có thêm thật nhiều niềm vui bên người thân.',
          'Nhân ngày sinh nhật, em xin kính chúc sếp luôn giữ được năng lượng và nhiệt huyết như bây giờ. Cảm ơn sếp đã là người lãnh đạo tận tâm của chúng em.',
          'Kính chúc sếp sinh nhật vui vẻ, sức khỏe viên mãn và có những khoảnh khắc nghỉ ngơi trọn vẹn bên gia đình. Em rất may mắn khi được làm việc dưới sự dẫn dắt của sếp.',
        ],
      },
      {
        title: 'Lời chúc sinh nhật sếp thân tình, gần gũi',
        wishes: [
          'Chúc mừng sinh nhật sếp! Cảm ơn sếp vì luôn lắng nghe và nhắc nhở nhẹ nhàng khi em làm chưa tốt. Hôm nay sếp cứ thoải mái nghỉ ngơi, việc nhỏ để cả nhóm lo.',
          'Sinh nhật sếp, cả nhóm chỉ mong một điều: sếp khỏe, vui và đừng thức khuya duyệt báo cáo nữa. Chúc sếp tuổi mới thật nhẹ nhàng.',
          'Em chúc sếp tuổi mới có thêm thật nhiều ý tưởng hay và nhiều khoảng lặng bình yên. Cảm ơn sếp vì đã luôn công bằng với mọi người trong nhóm.',
          'Chúc sếp sinh nhật vui vẻ! Làm việc cùng sếp, em học được cả chuyên môn lẫn cách đối xử tử tế với đồng nghiệp. Chúc sếp luôn thật khỏe và thật hạnh phúc.',
        ],
      },
      {
        title: 'Lời chúc sinh nhật sếp từ cả nhóm, cả phòng',
        wishes: [
          'Tập thể phòng xin gửi lời chúc mừng sinh nhật đến sếp. Kính chúc sếp sức khỏe, hạnh phúc và tiếp tục là người dẫn dắt để cả đội cùng đi xa.',
          'Cả nhóm chúc sếp sinh nhật vui vẻ, tuổi mới khỏe mạnh và thuận lợi mọi việc. Cảm ơn sếp đã luôn đồng hành và đứng ra bảo vệ anh em khi cần.',
          'Nhân ngày sinh nhật sếp, toàn thể anh chị em trong bộ phận kính chúc sếp luôn mạnh khỏe, bình an. Mong chúng em sẽ tiếp tục cùng sếp đạt được nhiều mục tiêu mới trong năm tới.',
          'Cả đội gửi sếp lời chúc sinh nhật ấm áp nhất. Có sếp, văn phòng này mới như một gia đình nhỏ. Chúc sếp tuổi mới thật nhiều niềm vui.',
        ],
      },
    ],
    tips: {
      title: 'Viết gì vào thiệp sinh nhật cho sếp?',
      items: [
        'Giữ giọng lịch sự và ngắn gọn: hai đến ba câu là đủ. Sếp nhận nhiều lời chúc trong ngày nên sự tinh tế quan trọng hơn độ dài.',
        'Cảm ơn một điều cụ thể sếp đã làm cho đội (một cơ hội, một lời góp ý) nghe chân thành hơn mọi lời khen chung chung.',
        'Tránh đùa về tuổi tác, ngoại hình hay chuyện riêng tư. Chỉ đùa khi hai bên đã rất thân.',
        'Cả nhóm cùng chúc thì cử một người tạo thiệp và điền tên phòng, nhóm vào ô "Người gửi" (ví dụ "Phòng Kinh doanh") để thiệp ghi "Từ Phòng Kinh doanh".',
      ],
    },
  },
  {
    slug: 'sinh-nhat-dong-nghiep',
    relation: 'colleague',
    who: 'đồng nghiệp',
    name: 'Sinh nhật đồng nghiệp',
    seoTitle: 'Lời chúc sinh nhật đồng nghiệp hay, vui, ngắn gọn + thiệp — Wishora',
    seoDescription:
      'Lời chúc sinh nhật đồng nghiệp ngắn gọn cho nhóm chat công ty, thân thiết và vui nhộn kiểu văn phòng. Tạo thiệp sinh nhật cho đồng nghiệp online miễn phí, gửi bằng một link.',
    cover: { glyph: '🍕', theme: 'pizza-party' },
    intro: [
      'Sinh nhật đồng nghiệp là dịp nhỏ nhưng giữ cho văn phòng có hơi ấm con người. Lời chúc không cần dài; cái cần là hợp với mức độ thân của hai người và hợp với không khí chung của nhóm chat công ty.',
      'Dưới đây có lời chúc ngắn để gõ nhanh trong nhóm chat, lời chúc cho đồng nghiệp đã thân thiết, và vài câu đùa kiểu văn phòng. Chọn câu hợp nhất, thêm một kỷ niệm làm việc chung rồi gửi thiệp bằng một đường link.',
    ],
    groups: [
      {
        title: 'Lời chúc sinh nhật đồng nghiệp ngắn gọn cho nhóm chat',
        wishes: [
          'Chúc mừng sinh nhật bạn! Tuổi mới ít họp, ít deadline gấp và nhiều ngày nghỉ thoải mái nhé.',
          'Chúc mừng sinh nhật bạn! Cảm ơn vì luôn sẵn sàng giúp mọi người mỗi khi cả nhóm bí ý tưởng. Hôm nay bạn nhớ ăn bánh kem ở văn phòng nhé.',
          'Sinh nhật vui vẻ! Mong tuổi mới của bạn có thật nhiều tin vui và thật ít email gửi lúc năm giờ chiều thứ Sáu.',
          'Chúc bạn một ngày sinh nhật thật nhẹ nhàng. Tuổi mới khỏe mạnh, công việc suôn sẻ và cuối tuần nào cũng được nghỉ trọn vẹn.',
          'Hôm nay bạn là nhân vật chính của cả văn phòng. Chúc mừng sinh nhật, mong bạn luôn giữ được nụ cười làm sáng cả buổi họp sáng thứ Hai.',
        ],
      },
      {
        title: 'Lời chúc sinh nhật đồng nghiệp thân thiết',
        wishes: [
          'Làm cùng nhau một thời gian mới thấy may mắn khi có bạn trong nhóm. Cảm ơn bạn vì những lần cùng làm thêm giờ và chia nhau gói bánh. Chúc mừng sinh nhật, mong tuổi mới của bạn thật rạng rỡ.',
          'Chúc mừng sinh nhật người đồng nghiệp tuyệt vời! Bạn là lý do nhiều buổi sáng đi làm của mình bớt nặng nề. Chúc bạn tuổi mới khỏe mạnh và thuận lợi mọi đường.',
          'Cảm ơn bạn vì đã luôn chia sẻ kinh nghiệm mà không hề giữ riêng. Chúc bạn sinh nhật vui vẻ, sự nghiệp thăng tiến và cuộc sống ngày càng nhiều niềm vui.',
          'Công ty có thể đổi sếp, đổi dự án, nhưng mong mình vẫn là đồng nghiệp tốt của nhau lâu thật lâu. Sinh nhật vui vẻ nhé!',
        ],
      },
      {
        title: 'Lời chúc sinh nhật đồng nghiệp vui nhộn',
        wishes: [
          'Chúc mừng sinh nhật! Tuổi mới chúc bạn ngày nào đi làm cũng có trà sữa mà không cần đặt, cà phê luôn nóng và máy in không bao giờ kẹt giấy.',
          'Sinh nhật bạn là ngày duy nhất trong năm mình hứa không giao thêm việc. Chúc bạn một ngày thảnh thơi và nhiều bánh ngon!',
          'Thêm một tuổi mới, thêm một năm bạn cứu cả nhóm khỏi những lần nộp báo cáo sát giờ. Chúc bạn khỏe, vui và luôn có đồng nghiệp bao dung.',
          'Chúc mừng sinh nhật! Mong bạn có đủ phép màu để thứ Hai nhanh qua, thứ Sáu nhanh tới và việc tồn đọng tự biến mất.',
        ],
      },
    ],
    tips: {
      title: 'Viết gì vào thiệp sinh nhật cho đồng nghiệp?',
      items: [
        'Trong nhóm chat công ty, một hai câu là vừa; lời chúc dài để dành cho đồng nghiệp đã thân.',
        'Chọn giọng theo mức độ thân: đồng nghiệp mới nên lịch sự, đồng nghiệp lâu năm có thể đùa một chút.',
        'Nhắc một kỷ niệm làm việc chung (một dự án, một buổi team building) làm lời chúc nghe thật hơn hẳn.',
        'Cần chúc cả phòng hay cả danh sách khách hàng? Trang Gửi hàng loạt tạo sẵn mỗi người một liên kết thiệp riêng, chỉ từ một mẫu lời chúc.',
      ],
    },
  },
  {
    slug: 'sinh-nhat-con',
    relation: 'child',
    who: 'con',
    name: 'Sinh nhật con',
    seoTitle: 'Lời chúc sinh nhật cho con trai, con gái hay, ý nghĩa + thiệp — Wishora',
    seoDescription:
      'Lời chúc sinh nhật cho con từ ba mẹ: bé nhỏ, tuổi teen và con đã trưởng thành. Tạo thiệp sinh nhật cho con online miễn phí, có hiệu ứng mở quà, gửi bằng một link qua Zalo.',
    cover: { glyph: '🦄', theme: 'unicorn-dream' },
    intro: [
      'Sinh nhật con là ngày ba mẹ nhìn lại một năm con lớn lên: thêm một chiếc răng, thêm một điều biết làm, thêm một nỗi lo. Lời chúc hay không nằm ở chữ đẹp mà ở chỗ con cảm thấy mình được yêu vô điều kiện.',
      'Các lời chúc dưới đây chia theo độ tuổi, vì bé ba tuổi, bạn mười lăm tuổi và người con đã đi làm cần những lời rất khác nhau. Chọn đúng nhóm, sửa tên gọi ở nhà của con rồi gửi thiệp để con tự tay bấm mở món quà.',
    ],
    groups: [
      {
        title: 'Lời chúc sinh nhật con yêu thương',
        wishes: [
          'Chúc mừng sinh nhật con yêu! Ba mẹ biết ơn vì mỗi ngày được nhìn con lớn lên. Ba mẹ không mong con phải giỏi nhất, chỉ mong con luôn khỏe, luôn vui và biết rằng ngôi nhà này luôn chờ con về.',
          'Con ơi, từ ngày có con, cuộc sống của ba mẹ có thêm rất nhiều tiếng cười. Sinh nhật hôm nay, ba mẹ chúc con tuổi mới ngoan, khỏe, tự tin và dám làm những điều con yêu thích.',
          'Con là điều tuyệt vời nhất đã đến với ba mẹ. Mỗi cái ôm của con là phần thưởng lớn nhất. Chúc con sinh nhật vui vẻ và lớn lên bằng thật nhiều yêu thương.',
          'Hôm nay con thêm một tuổi, ba mẹ thêm một năm tự hào. Cảm ơn con vì đã đến, vì đã cố gắng và vì đã là chính con. Chúc con mọi điều tốt đẹp nhất.',
        ],
      },
      {
        title: 'Lời chúc sinh nhật cho bé yêu',
        wishes: [
          'Chúc mừng sinh nhật bé yêu của ba mẹ! Chúc con ăn ngoan, ngủ ngon, mau lớn và luôn cười thật tươi như ánh nắng ban mai.',
          'Hôm nay là sinh nhật của bé, ba mẹ chúc con thật nhiều bánh kem, thật nhiều bạn chơi cùng và thật nhiều giấc mơ đẹp. Yêu con nhất trên đời!',
          'Bé ơi, thổi nến thật to rồi ước một điều thật đẹp nhé. Ba mẹ chúc con luôn khỏe mạnh, hồn nhiên và được yêu thương mỗi ngày.',
          'Con lớn thêm một tuổi rồi, biết thêm nhiều điều mới. Ba mẹ chúc con luôn tò mò, luôn vui và không bao giờ sợ hỏi "tại sao". Sinh nhật vui vẻ nhé bé cưng!',
        ],
      },
      {
        title: 'Lời chúc sinh nhật con tuổi teen',
        wishes: [
          'Chúc mừng sinh nhật con! Ba mẹ biết con đang lớn và có những bí mật riêng, nhưng cánh cửa nhà mình luôn mở để con kể bất cứ điều gì. Chúc con tuổi mới tự tin, vui vẻ và biết yêu bản thân.',
          'Tuổi mới của con, ba mẹ mong con cứ vấp ngã thoải mái, vì sau mỗi lần ngã con sẽ mạnh mẽ hơn. Ba mẹ luôn đứng ở phía sau. Sinh nhật vui vẻ con yêu!',
          'Con không cần phải hoàn hảo để ba mẹ thương. Con chỉ cần là con thôi. Chúc con tuổi mới thật nhiều bạn tốt, nhiều niềm vui và nhiều ngày học thật vui.',
        ],
      },
      {
        title: 'Lời chúc sinh nhật con đã trưởng thành',
        wishes: [
          'Con đã lớn thật rồi, đến mức ba mẹ phải ngước nhìn con. Sinh nhật này ba mẹ chỉ mong con khỏe mạnh, bình an giữa những bộn bề và nhớ rằng, dù con bao nhiêu tuổi, con vẫn là đứa trẻ của ba mẹ.',
          'Chúc mừng sinh nhật con. Ba mẹ không dám khuyên nhiều nữa vì con đã biết tự đi con đường của mình. Ba mẹ chỉ chúc con luôn mạnh mẽ, tử tế và nhớ về nhà ăn cơm.',
          'Cảm ơn con vì đã trưởng thành thật đẹp. Ba mẹ tự hào về con, về những gì con đã làm và cả những gì con còn đang cố gắng. Chúc con tuổi mới nhiều may mắn.',
        ],
      },
    ],
    tips: {
      title: 'Viết gì vào thiệp sinh nhật cho con?',
      items: [
        'Gọi con bằng tên ở nhà hay biệt danh ba mẹ vẫn gọi, nhập đúng tên đó vào ô người nhận để thiệp thật gần gũi.',
        'Với bé nhỏ, ba mẹ mở thiệp cùng con và đọc to lời chúc; với con lớn, gửi riêng để con đọc một mình.',
        'Nhắc một điều con đã cố gắng trong năm qua (tập đạp xe, biết tự dọn đồ chơi, điểm tốt). Trẻ nhớ lời khen cụ thể rất lâu.',
        'Tránh so sánh với bạn bè hay đặt kỳ vọng nặng. Sinh nhật là ngày để con cảm thấy được yêu mà không cần điều kiện.',
      ],
    },
  },
  {
    slug: 'sinh-nhat-co-giao',
    relation: 'teacher',
    who: 'cô giáo',
    name: 'Sinh nhật cô giáo',
    seoTitle: 'Lời chúc sinh nhật cô giáo chân thành, ý nghĩa + thiệp online — Wishora',
    seoDescription:
      'Lời chúc sinh nhật cô giáo từ học sinh nhỏ, học sinh lớn, sinh viên, cả lớp và phụ huynh. Tạo thiệp sinh nhật cô giáo online miễn phí, gửi bằng một link, không cần đăng ký.',
    cover: { glyph: '📖', theme: 'vintage-paper' },
    intro: [
      'Cô giáo nhận nhiều lời chúc nhất vào ngày 20/11, nhưng sinh nhật mới là dịp cô thấy mình được nhớ đến như một con người chứ không chỉ một nghề. Lời chúc ngắn, chân thành và có một điều cụ thể về cô là đủ.',
      'Các lời chúc dưới đây chia theo người gửi: học sinh nhỏ xưng "con", học sinh lớn và sinh viên xưng "em", và lời chúc thay mặt cả lớp hay phụ huynh. Chọn câu hợp với bạn, sửa cho đúng chuyện của lớp mình rồi gửi thiệp bằng một đường link.',
    ],
    groups: [
      {
        title: 'Lời chúc sinh nhật cô giáo từ học sinh nhỏ',
        wishes: [
          'Chúc mừng sinh nhật cô! Con cảm ơn cô đã dạy con đọc, dạy con viết và dạy con cả cách làm người ngoan. Con chúc cô thật nhiều sức khỏe, luôn vui và luôn xinh đẹp ạ.',
          'Cô ơi, hôm nay là sinh nhật cô, cả lớp con thương cô nhiều lắm. Con chúc cô ăn thật nhiều bánh, có thật nhiều hoa và không bị mệt khi dạy tụi con.',
          'Con yêu cô vì cô luôn nhẹ nhàng ngay cả khi con làm bài sai. Sinh nhật cô, con chúc cô luôn mạnh khỏe và vui vẻ để tiếp tục là cô giáo của con thật lâu.',
          'Con chúc cô sinh nhật thật vui. Con hứa sẽ chăm học, ngoan ngoãn và không nói chuyện riêng trong giờ để cô đỡ phải nhắc.',
        ],
      },
      {
        title: 'Lời chúc sinh nhật cô giáo từ học sinh, sinh viên',
        wishes: [
          'Em chúc mừng sinh nhật cô. Cảm ơn cô đã không chỉ dạy kiến thức mà còn dạy em cách tin vào chính mình. Em kính chúc cô tuổi mới dồi dào sức khỏe, bình an và luôn hạnh phúc.',
          'Sinh nhật cô, em muốn nói lời cảm ơn vì những lần cô kiên nhẫn giảng lại bài cho em. Em chúc cô luôn mạnh khỏe, nghề nghiệp thuận lợi và được học trò yêu thương.',
          'Dù em đã tốt nghiệp rất lâu, em vẫn nhớ từng lời cô dặn. Nhân ngày sinh nhật, em kính chúc cô thật nhiều sức khỏe và niềm vui. Em luôn biết ơn cô.',
          'Có những người thầy cô chỉ dạy một môn học, nhưng cô đã dạy em cả một cách sống. Chúc mừng sinh nhật cô, em chúc cô bình yên và có thêm thật nhiều lứa học trò hiểu và quý cô.',
          'Em chúc cô một sinh nhật thật ấm áp. Mong cô luôn giữ được ngọn lửa nhiệt huyết ấy, vì nó đã thắp sáng cho biết bao học trò, trong đó có em.',
        ],
      },
      {
        title: 'Lời chúc sinh nhật cô giáo từ cả lớp và phụ huynh',
        wishes: [
          'Cả lớp xin chúc mừng sinh nhật cô giáo kính yêu! Chúng em chúc cô luôn khỏe mạnh, vui vẻ và mãi là người lái đò tận tụy của lớp mình.',
          'Thay mặt các bạn trong lớp, em gửi đến cô lời chúc sinh nhật chân thành nhất. Cảm ơn cô đã luôn công bằng và thương yêu cả lớp như những người con.',
          'Thay mặt phụ huynh của lớp, xin kính chúc cô giáo sinh nhật vui vẻ, nhiều sức khỏe và hạnh phúc. Cảm ơn cô đã tận tâm chăm sóc, dạy dỗ các con mỗi ngày.',
          'Chúc mừng sinh nhật cô giáo! Các con luôn nhắc về cô ở nhà với tình cảm thật đặc biệt. Gia đình xin gửi lời cảm ơn và chúc cô thật nhiều sức khỏe.',
        ],
      },
    ],
    tips: {
      title: 'Viết gì vào thiệp sinh nhật cho cô giáo?',
      items: [
        'Nhắc đúng một điều cô đã làm cho bạn: một lần cô động viên, một bài học nhớ mãi. Một chi tiết thật nặng hơn cả đoạn văn mẫu.',
        'Học sinh nhỏ xưng "con", học sinh lớn và sinh viên xưng "em". Đổi đại từ cho khớp với cách bạn vẫn gọi cô.',
        'Cả lớp cùng chúc thì một bạn đại diện tạo thiệp và điền "Tập thể lớp 12A1" vào ô "Người gửi" để thiệp ghi tên cả lớp.',
        'Nếu bạn gửi cho thầy, đổi "cô" thành "thầy" trong lời chúc là xong.',
      ],
    },
  },
]);

export const getBirthdayAudience = (slug) => BIRTHDAY_AUDIENCES.find((a) => a.slug === slug) ?? null;
export const audienceByRelation = (relation) => BIRTHDAY_AUDIENCES.find((a) => a.relation === relation) ?? null;
/** Tiêu đề H1 của trang theo đối tượng (trang tĩnh và form tạo thiệp dùng chung để không lệch nhau). */
export const audienceHeading = (a) => `Tạo thiệp sinh nhật cho ${a.who}`;
/** Mọi lời chúc của một trang theo đối tượng (phẳng). */
export const audienceWishes = (a) => a.groups.flatMap((g) => g.wishes);
