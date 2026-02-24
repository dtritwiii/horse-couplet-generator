// API: 隨機生成馬年吉祥話
const phrases = [
  { text: "馬上有成功", description: "事業飛速進展" },
  { text: "馬上有財富", description: "收入節節上升" },
  { text: "馬上有愛情", description: "感情甜蜜美滿" },
  { text: "馬上有健康", description: "身體強健活力" },
  { text: "馬上有機會", description: "好運不斷來臨" },
  { text: "馬上有升職", description: "職場步步高升" },
  { text: "馬上有知識", description: "學業碩果累累" },
  { text: "馬上有幸福", description: "生活溫暖美滿" }
];

export default function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];
  res.status(200).json(randomPhrase);
}
