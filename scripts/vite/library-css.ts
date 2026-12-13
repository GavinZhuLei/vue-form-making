import { posix } from 'node:path'
import type { Plugin } from 'vite'

/** 按产物模块关联 CSS，使消费端可以随组件一起裁剪样式。 */
export function libraryCss(): Plugin {
  return {
    name: 'form-making-library-css',
    apply: 'build',
    enforce: 'post',

    config() {
      return { build: { cssCodeSplit: true } }
    },

    generateBundle(options, bundle) {
      for (const chunk of Object.values(bundle)) {
        if (chunk.type !== 'chunk') continue

        const styles = (
          chunk as typeof chunk & {
            viteMetadata?: { importedCss: Set<string> }
          }
        ).viteMetadata?.importedCss
        if (!styles?.size) continue

        const imports = [...styles].map((style) => {
          let path = posix.relative(posix.dirname(chunk.fileName), style)
          if (!path.startsWith('.')) path = `./${path}`

          return options.format === 'es'
            ? `import ${JSON.stringify(path)};`
            : `require(${JSON.stringify(path)});`
        })

        // CJS 的严格模式指令必须位于语句之前，不能被新增的 require 挤出指令区。
        if (options.format === 'cjs' && /^(["'])use strict\1;/.test(chunk.code)) {
          imports.unshift('"use strict";')
        }
        chunk.code = `${imports.join('\n')}\n${chunk.code}`

        // 前置引用会增加行数，同步平移映射，保留生产环境调试位置。
        const offset = ';'.repeat(imports.length)
        if (chunk.map) chunk.map.mappings = offset + chunk.map.mappings

        const mapAsset = bundle[`${chunk.fileName}.map`]
        if (mapAsset?.type === 'asset') {
          const map = JSON.parse(String(mapAsset.source))
          map.mappings = offset + map.mappings
          mapAsset.source = JSON.stringify(map)
        }
      }
    },
  }
}
