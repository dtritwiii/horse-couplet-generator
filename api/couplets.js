// API: 隨機生成對聯（與資策會業務相關）
const couplets = [
  {
    up: "人工智慧引領轉型路",
    down: "馬年駿馬跑出新天地",
    desc: "AI轉型"
  },
  {
    up: "數據驅動決策精準快",
    down: "駿馬奔騰財源滾滾來",
    desc: "數據賦能"
  },
  {
    up: "數位轉型新時代開啟",
    down: "馬年好運福祿壽全圓",
    desc: "數字經濟"
  },
  {
    up: "雲計算融合創新無限",
    down: "駿馬嘶鳴幸福年年有",
    desc: "雲平台"
  },
  {
    up: "區塊鏈技術守護信任誠",
    down: "馬蹄奔遠前程似錦繡",
    desc: "區塊鏈"
  },
  {
    up: "物聯網連接萬物聯天下",
    down: "駿馬展翅夢想成真時",
    desc: "IoT賦能"
  },
  {
    up: "網絡安全防護數據金庫",
    down: "馬年吉祥生意興隆昌",
    desc: "安全防護"
  },
  {
    up: "大數據挖掘商機無窮盡",
    down: "駿馬奮蹄事業達高峰",
    desc: "大數據"
  }
];

export default function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const randomCouplet = couplets[Math.floor(Math.random() * couplets.length)];
  res.status(200).json(randomCouplet);
}
