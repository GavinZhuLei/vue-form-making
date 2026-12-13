import { createRouter, type RouterHistory } from 'vue-router'
import App from './App.vue'
import { playgroundLibraries } from './libraries'

export function createPlaygroundRouter(history: RouterHistory) {
  const defaultRoute = { name: playgroundLibraries[0]!.id }

  return createRouter({
    history,
    routes: [
      { path: '/', redirect: defaultRoute },
      ...playgroundLibraries.map(({ id }) => ({ path: `/${id}`, name: id, component: App })),
      { path: '/:pathMatch(.*)*', redirect: defaultRoute },
    ],
  })
}
