import type { Plugin } from 'vite'

/** 监听应用根目录外的 SDK 源码，让纯类型依赖也能触发 Vue 的缓存失效与热更新。 */
export function watchSourceRoots(roots: readonly string[]): Plugin {
  return {
    name: 'form-making-watch-source-roots',
    apply: 'serve',

    configureServer(server) {
      server.watcher.add([...roots])
    },
  }
}
