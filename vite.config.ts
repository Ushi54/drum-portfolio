import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // ページは2つ：トップと「ホーム画面に追加する方法」（/home-screen/）
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        homeScreen: resolve(__dirname, 'home-screen/index.html'),
      },
    },
  },
})
