/**
 * Theme thiệp do workflow SEO hằng tuần sinh bằng Gemini (.github/workflows/weekly-seo.yml). File do tools/marketing/weekly-seo.mjs
 * ghi lại mỗi lần chạy, mỗi mục kèm `occasionId` (dịp được thêm theme này vào themeIds). Phần CSS tương ứng nằm trong
 * css/themes.css, giữa hai dòng AUTO-THEMES:START / AUTO-THEMES:END. Sửa hoặc xóa trực tiếp ở đây (kể cả ngay trong PR) là được;
 * xóa theme thì xóa luôn khối CSS của nó.
 */
export const AUTO_THEMES = [
  {
    "id": "spooky-night",
    "name": "Spooky Night",
    "description": "Đêm Halloween ma mị với sắc xanh tím và ánh nến lung linh.",
    "colors": [
      "#110b26",
      "#ff6b18",
      "#1f143d"
    ],
    "intro": "gift",
    "group": "intl",
    "occasionId": "halloween",
    "sample": "Chúc Mừng Halloween",
    "seal": "🎃",
    "decor": [
      "🦇",
      "🕷️",
      "🍬"
    ],
    "ambient": {
      "chars": [
        "🦇",
        "👻",
        "🕸️",
        "✨"
      ],
      "count": 16,
      "motion": "drift"
    },
    "confetti": {
      "colors": [
        "#ff6b18",
        "#9b5de5",
        "#00f5d4",
        "#f15bb5"
      ],
      "chars": [
        "🍬",
        "👻"
      ],
      "charRatio": 0.2
    }
  },
  {
    "id": "winter-pine",
    "name": "Winter Pine",
    "description": "Rừng thông mùa đông, sắc xanh trầm và ánh vàng ấm áp.",
    "colors": [
      "#1b3a2b",
      "#d4af37",
      "#0d1f17"
    ],
    "intro": "gift",
    "group": "intl",
    "occasionId": "christmas",
    "sample": "Giáng Sinh An Lành",
    "seal": "🎄",
    "decor": [
      "❄️",
      "⭐",
      "🎄"
    ],
    "ambient": {
      "chars": [
        "❄️",
        "✨",
        "⭐",
        "🌲"
      ],
      "count": 18,
      "motion": "fall"
    },
    "confetti": {
      "colors": [
        "#d4af37",
        "#ffffff",
        "#8c7123",
        "#c85a32",
        "#2e5a44"
      ],
      "chars": [
        "❄️",
        "✨"
      ],
      "charRatio": 0.2
    }
  },
  {
    "id": "frosty-pine",
    "name": "Frosty Pine",
    "description": "Sắc xanh băng giá và ánh đèn vàng rực rỡ mùa lễ hội",
    "colors": [
      "#143642",
      "#e0a96d",
      "#0f2933"
    ],
    "intro": "gift",
    "group": "intl",
    "occasionId": "christmas",
    "sample": "Giáng Sinh An Lành",
    "seal": "🎄",
    "decor": [
      "❄️",
      "🎁",
      "⭐"
    ],
    "ambient": {
      "chars": [
        "❄️",
        "✨",
        "⭐",
        "🌨️"
      ],
      "count": 18,
      "motion": "fall"
    },
    "confetti": {
      "colors": [
        "#e0a96d",
        "#f0f7f4",
        "#c8965c",
        "#ffffff"
      ],
      "chars": [
        "❄️",
        "✨"
      ],
      "charRatio": 0.2
    }
  },
  {
    "id": "ruby-velvet",
    "name": "Ruby Velvet",
    "description": "Sắc đỏ ruby ấm áp và ánh nhũ vàng cho Giáng sinh rực rỡ.",
    "colors": [
      "#8b0000",
      "#d4af37",
      "#500000"
    ],
    "intro": "gift",
    "group": "intl",
    "occasionId": "christmas",
    "sample": "Giáng Sinh An Lành",
    "seal": "🎄",
    "decor": [
      "🎄",
      "⭐",
      "🎁"
    ],
    "ambient": {
      "chars": [
        "❄",
        "✨",
        "⭐",
        "🌟"
      ],
      "count": 18,
      "motion": "fall"
    },
    "confetti": {
      "colors": [
        "#d4af37",
        "#ffffff",
        "#ff4d4d",
        "#ffe600"
      ],
      "chars": [
        "❄",
        "⭐"
      ],
      "charRatio": 0.2
    }
  },
  {
    "id": "midnight-firework",
    "name": "Midnight Firework",
    "description": "Khoảnh khắc giao thừa rực rỡ với bầu trời đêm pháo hoa lung linh",
    "colors": [
      "#0f172a",
      "#f59e0b",
      "#1e1b4b"
    ],
    "intro": "gift",
    "group": "tet",
    "occasionId": "giao-thua",
    "sample": "Chúc Mừng Năm Mới",
    "seal": "⭐",
    "decor": [
      "🎆",
      "✨",
      "🎇"
    ],
    "ambient": {
      "chars": [
        "✨",
        "🎆",
        "🌟",
        "🎇",
        "💫"
      ],
      "count": 20,
      "motion": "twinkle"
    },
    "confetti": {
      "colors": [
        "#f59e0b",
        "#ef4444",
        "#ec4899",
        "#3b82f6",
        "#10b981"
      ],
      "chars": [
        "✨",
        "🎉"
      ],
      "charRatio": 0.3
    }
  }
];
