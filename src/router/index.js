// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

// 导入所有视图组件
import HomePage from '@/views/HomePage.vue'
import ChatPage from '@/views/ChatPage.vue' // ✨ 只导入这一个通用的聊天页面

const routes = [
  { path: '/', component: HomePage },
  { 
    path: '/chat/:animal', // ✨ 定义一个可以匹配所有动物的动态路由
    component: ChatPage,
    props: true 
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router