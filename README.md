# ⚔️ 望嘉國小學習扶助遊戲系統（3D 方塊冒險 × 弱點強化 RPG）

結合 **Minecraft 風格 3D 方塊世界** 與 **傳統勇者鬥惡龍指令式回合制戰鬥** 的學習冒險遊戲，並已整合「個別化學習扶助考古題練習系統（AI 版）」雲端與本地題庫！

## ✨ 遊戲特色
- **多元 3D 方塊地理環境**：王都阿雷夫（城鎮）、希望草原、熱砂荒漠（綠洲／金字塔）、古代石窟迷宮、珊瑚海淵（水下游泳與氧氣系統）、極寒冰峰與灼熱火山絕境。
- **指令式回合制戰鬥**：支援攻擊、防禦、特技、咒文、道具與逃跑，依角色與魔物速度（AGI）結算行動順序。
- **裝備與夥伴收集**：18 個隱藏寶箱與商店系統，可穿戴武器／防具／盾牌／飾品（3D 外觀即時同步），並招募艾莉娜、雷歐、賽琳娜 3 位夥伴並肩作戰。
- **學生個別登入與弱點特訓**：
  - 輸入學號／座號登入後，自動載入該生在考古題系統中的個人弱點知識節點（支援 216 個節點、8,865 題）。
  - 可選擇「全部弱點自動輪流」或「鎖定單一弱點節點」練習，同一弱點每完成 5 題即自動同步戰績回雲端資料庫。
  - 每位學生擁有獨立的冒險存檔進度。

---

## 🎮 操作說明
- `W / A / S / D`：移動（按住 `Shift` 衝刺）
- `空白鍵`：跳躍（水下時為上浮）
- `滑鼠拖曳` 或 `← / →`：旋轉視角
- `E`：對話、開寶箱、挑戰 BOSS
- `I`：開啟隊伍狀態、裝備與道具
- `M`：世界地圖與魯拉傳送水晶
- `Q`：切換學生帳號、鎖定弱點單元與調整難度
- `V`：切換第一／第三人稱視角

---

## 🚀 本機一鍵啟動
- **Windows 使用者**：直接雙擊資料夾中的 `開始遊戲.bat` 即可自動啟動並開啟瀏覽器遊玩。
- **開發／指令啟動**：
  ```bash
  npm install
  npm start
  ```
- 若本機更新了上層 `../考古題分析/考古題練習系統_AI版` 題庫，可執行 `npm run sync-bank` 重新同步 `public/exam-bank.json`。

---

## 🌐 上傳至 GitHub 與自動部署（GitHub Pages）

本專案已內建 `.gitignore`、`vite.config.js`（相對路徑 `base: './'`）與 `.github/workflows/deploy.yml`：

1. **建立 GitHub Repository**：在 GitHub 新增一個公開（或私人）Repository（建議不要勾選 Add README，保持空倉）。
2. **上傳檔案**（任選一種方式）：
   - **方式 A（GitHub Desktop 或 Git CLI）**：
     ```bash
     git init
     git add .
     git commit -m "Initial commit: Minecraft Dragon Quest 3D"
     git branch -M main
     git remote add origin https://github.com/<你的帳號>/<倉庫名稱>.git
     git push -u origin main
     ```
   - **方式 B（網頁直接上傳）**：
     - 到 GitHub 新建的 Repository 頁面點選 **uploading an existing file**。
     - **不要上傳 `node_modules` 與 `dist`**（上傳 `index.html`、`package.json`、`package-lock.json`、`vite.config.js`、`start-game.mjs`、`開始遊戲.bat`、`.gitignore`、`.gitattributes`、`.github/`、`public/`、`scripts/`、`src/`）。
3. **啟用 GitHub Pages**：
   - 進入 GitHub Repository 的 **Settings → Pages**。
   - **Build and deployment → Source** 選擇 **GitHub Actions**。
   - 推送後 GitHub Actions 會自動執行 `npm ci && npm run build` 並發布線上遊戲網址（`https://<你的帳號>.github.io/<倉庫名稱>/`），學生只需打開網址即可直接使用！
