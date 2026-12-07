import { createApp } from 'vue'
import { createWebHistory, RouterView } from 'vue-router'
import { createPlaygroundRouter } from './router'
import './app.css'

const router = createPlaygroundRouter(createWebHistory(import.meta.env.BASE_URL))
createApp(RouterView).use(router).mount('#app')
