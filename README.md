# chouna.app

chouna.app 主站。chouna 是樹林的意思：這裡是孕育生命的地方，每個子網域不是「工具」而是一個生命，從種子、萌芽長成樹，最後成為森林。主站負責發布消息、寫文章，並把這些生命串在一起。

- **框架**：[Astro](https://astro.build)（純靜態輸出）
- **後台**：[Sveltia CMS](https://github.com/sveltia/sveltia-cms)，位於 `/admin`，內容直接 commit 到 GitHub
- **內容**：Markdown / YAML，全部在 repo 裡

## 開發

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # 輸出到 dist/
npx astro check  # 型別檢查
```

## 內容放在哪

| 內容 | 位置 | 說明 |
| --- | --- | --- |
| 文章 | `src/content/posts/*.md` | 檔名（或 `slug`）就是網址 `/posts/<slug>/` |
| 消息 | `src/content/news/*.md` | 網址 `/news/<slug>/` |
| 生命 | `src/content/lives/*.yaml` | `stage`：`seed` 種子 / `sprout` 萌芽 / `tree` 成樹；`element`：風水火土；`subdomain: coach` → `coach.chouna.app` |
| 網站設定、社群連結 | `src/data/site.json` | |
| 上傳的圖片 | `public/uploads/` | |

文章與消息都以卡片呈現，`cover` 是首圖；沒放首圖時會依網址固定配一張森林小動物／小精靈的預設圖，也可以用 `creature` 欄位指定（貉、小精靈、貓頭鷹、狐狸、兔子、蘑菇，以及台灣黑熊、台灣藍鵲、台灣獼猴、梅花鹿、莫氏樹蛙、穿山甲）（`src/components/DefaultCover.astro`）。

`draft: true` 的文章與消息只在 `npm run dev` 看得到，不會被 build 出去。

欄位定義在 `src/content.config.ts`，後台表單在 `public/admin/config.yml`，新增欄位時兩邊都要改。

## 後台 `/admin`

- **本機**：`npm run dev` 後用 Chrome / Edge 開 `http://localhost:4321/admin/`，選「Work with Local Repository」並選這個資料夾，存檔會直接寫入本機檔案。
- **線上**：先把 `public/admin/config.yml` 的 `repo` 改成自己的 `帳號/repo`。登入可用 GitHub Personal Access Token（需要該 repo 的 Contents 讀寫權限），或另外架 [sveltia-cms-auth](https://github.com/sveltia/sveltia-cms-auth) 改用 GitHub OAuth 按鈕登入。

後台存檔 = 對 `main` 的一次 commit，主機會自動重新部署。

## 新增生命

在 `src/content/lives/` 加一個 YAML（或從後台新增）。首頁的樹林、`/forest/` 與 `/api/forest.json` 會一起更新：種子埋在土裡、萌芽是一株芽、成樹才會出現子網域連結，果實顏色跟著元素走。
`/api/forest.json` 開放跨網域讀取，各子網域可以抓這份清單做共用導覽。

## 設計

配色與意象來自自然：土地、樹、風、水、火，深色模式是夜裡的森林與星空。色票集中在 `src/styles/global.css` 最上面。

## SEO

- 每頁都有標題、描述、canonical 與 Open Graph 標籤；文章與消息內頁另有結構化資料（JSON-LD）。沒填摘要時，描述會自動取內文開頭。
- 分享預覽圖：有上傳首圖就用首圖，否則 build 時把預設的小動物圖轉成 PNG（`src/pages/og/`）。
- 文章的標籤各有一頁：`/tags/<標籤>/`。
- `sitemap-index.xml`、`robots.txt`、`rss.xml` 自動產生。

## 部署

部署在 Cloudflare Workers（靜態資產），連結 GitHub repo 後每次 push 到 `main` 會自動部署。
Build command `npm run build`，Deploy command `npx wrangler deploy`；設定在 `wrangler.jsonc`（把 `dist/` 當成網站內容）。Node 版本需 22.23.4 以上。
