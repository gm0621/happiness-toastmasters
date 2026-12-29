# 樂陶陶中文國際演講會

[官方網站](https://gm0621.github.io/happiness-toastmasters/) · [例會公告](https://www.facebook.com/621560948001891/) · [參訪登記](https://hypelink.app/@happinesstoastmasters?cat=聯絡我們)

樂陶陶是位於台中南屯的中文演講分會。網站提供例會流程、[例會精彩花絮](https://gm0621.github.io/happiness-toastmasters/#gallery)、來賓常見問題和兩分鐘即席演講練習。計時功能在瀏覽器執行，不使用麥克風。

## 維護

- GitHub Pages 從 `main` 分支的 `/docs` 目錄發布。網站為靜態 HTML、CSS 及 JavaScript，無須建置。
- 例會與參訪資訊在 `docs/index.html`。調整費用、時間或地點時，請一併檢查網頁摘要、首頁資訊、常見問題、參訪視窗及 HypeLink。
- 樣式在 `docs/styles.css`，即席題庫與計時功能在 `docs/app.js`。
- 本機預覽時，在儲存庫根目錄執行 `python3 -m http.server 8746 --bind 127.0.0.1 --directory docs`。

## 素材

[第 707 次例會「生活小秘方」](https://www.facebook.com/permalink.php?story_fbid=pfbid0R4qTYcVHG2ZgsYNWMs3UHQjK5dYQcbJdyntidDgfcw6oMhmmjzw3XGT5a6wT7JPXl&id=100066980556948) 於 2026 年 11 月 27 日舉行。現場照片取自樂陶陶 Facebook 粉專公開貼文，精選 5 張轉為 WebP，存於 `docs/assets/meetings/707/`。更新相簿時，請同步調整 `docs/index.html` 的場次、日期、圖說、照片路徑、尺寸及原文連結。相簿不會自動同步 Facebook。

網站使用原創情境插畫。Noto 字型子集依 [SIL Open Font License 1.1](docs/assets/OFL.txt) 提供。
