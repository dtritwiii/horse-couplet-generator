# 🐴 馬年吉祥話與對聯生成器

與資策會一起迎接馬年好運！

## 功能

- ✨ **馬上有吉祥話** - 8種不同主題的馬年祝福語
- 🎊 **對聯生成** - 與AI/數據/轉型相關的對聯
- 📋 **快速複製** - 一鍵複製生成的內容
- 🌐 **響應式設計** - 完美支持桌面和移動設備

## 技術棧

- **前端**: Vite + React 18 + CSS3
- **後端**: Vercel API Routes (Node.js)
- **部署**: Vercel + GitHub Actions

## 快速開始

### 本地開發

```bash
# 安裝依賴
npm install

# 啟動開發服務器
npm run dev

# 構建生產版本
npm run build
```

### API 文檔

#### GET /api/phrases
返回隨機的馬年吉祥話

響應範例:
```json
{
  "text": "馬上有成功",
  "description": "事業飛速進展"
}
```

#### GET /api/couplets
返回隨機的馬年對聯

響應範例:
```json
{
  "up": "人工智慧引領轉型路",
  "down": "馬年駿馬跑出新天地",
  "desc": "AI轉型"
}
```

## 部署到 Vercel

1. 將代碼推送到 GitHub
2. 在 Vercel 導入項目
3. 設置 GitHub Actions secrets:
   - `VERCEL_TOKEN`
   - `VERCEL_ORG_ID`
   - `VERCEL_PROJECT_ID`
4. 推送到 main 分支自動部署

## 項目結構

```
horse-couplet-generator/
├── api/                    # Vercel API Routes
│   ├── phrases.js         # 吉祥話 API
│   └── couplets.js        # 對聯 API
├── src/                    # React 源代碼
│   ├── App.jsx            # 主組件
│   ├── App.css            # 樣式
│   ├── index.css          # 全局樣式
│   └── main.jsx           # 入口點
├── index.html             # HTML 模板
├── vite.config.js         # Vite 配置
├── vercel.json            # Vercel 配置
└── package.json           # 項目依賴
```

## 吉祥話列表

1. 馬上有成功
2. 馬上有財富
3. 馬上有愛情
4. 馬上有健康
5. 馬上有機會
6. 馬上有升職
7. 馬上有知識
8. 馬上有幸福

## 對聯主題

- AI轉型
- 數據賦能
- 數字經濟
- 雲平台
- 區塊鏈
- IoT賦能
- 安全防護
- 大數據

## 許可證

MIT

## 作者

資策會 AI 創新團隊
