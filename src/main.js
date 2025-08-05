// src/main.js
import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // 导入你的路由实例
import './style.css' // 确保你的全局样式还在

const app = createApp(App)
app.use(router) // 注册 Vue Router
app.mount('#app')