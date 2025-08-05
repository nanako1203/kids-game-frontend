

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

import path from 'path'; // 导入 path 模块
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      // 在这里添加 @ 别名，指向 src 文件夹
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 9000, // 尝试一个非常高的端口号
    // host: true // 如果你想通过局域网访问，可以加上
  }
})