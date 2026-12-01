import { defineConfig } from 'vite';

export default defineConfig({
  // 使用相對路徑，確保部署到 GitHub Pages 子路徑（/<repo-name>/）或本機伺服器都能正常載入資源
  base: './',
});
