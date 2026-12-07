import { createApp } from 'vue'
import { createWebHashHistory, createWebHistory, RouterView } from 'vue-router'
import { createPlaygroundRouter } from './router'
import './app.css'

const createHistory =
  (import.meta.env.MODE === 'github-pages' && createWebHashHistory) || createWebHistory

const router = createPlaygroundRouter(createHistory(import.meta.env.BASE_URL))
createApp(RouterView).use(router).mount('#app')
