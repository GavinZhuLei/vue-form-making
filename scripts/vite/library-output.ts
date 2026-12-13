import { resolve } from 'node:path'
import type { Plugin } from 'vite'

/** 保留模块粒度和公共入口，只为内部实现生成扁平的哈希文件名。 */
export function libraryOutput(): Plugin {
  const entries = new Map<string, string>()

  return {
    name: 'form-making-library-output',

    configResolved(config) {
      const entry = config.build.lib && config.build.lib.entry
      if (!entry) throw new Error('产物布局插件仅用于 SDK 库构建')

      if (typeof entry === 'string') entries.set(resolve(entry), 'index')
      else if (!Array.isArray(entry)) {
        for (const [name, file] of Object.entries(entry)) entries.set(resolve(file), name)
      } else throw new Error('SDK 多入口必须显式指定公共入口名称')
    },

    outputOptions(options) {
      const extension = options.format === 'es' ? 'js' : 'cjs'

      return {
        ...options,

        entryFileNames(chunk) {
          const name = chunk.facadeModuleId && entries.get(chunk.facadeModuleId)

          return name ? `${name}.${extension}` : `chunks/[hash].${extension}`
        },

        chunkFileNames: `chunks/[hash].${extension}`,

        assetFileNames: (asset) =>
          asset.name?.endsWith('.css') ? 'styles/[hash][extname]' : 'assets/[hash][extname]',
      }
    },
  }
}
