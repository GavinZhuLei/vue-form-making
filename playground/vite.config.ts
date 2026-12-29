import { defineConfig } from 'vite'
import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { version as coreVersion } from '../packages/core/package.json'
import { watchSourceRoots } from '../scripts/vite/watch-source-roots'
import { componentStyles } from '../scripts/vite/component-styles'
import tailwind from '@tailwindcss/vite'
import { fieldPackageNames } from '../scripts/field-packages'
import { elementPlusTheme } from './src/libraries/element-plus/theme'

const sdkPackages = new Set(['core', 'ui', 'renderer', 'designer', ...fieldPackageNames])
const runtimePackages = new Set(['renderer', 'designer'])

export default defineConfig({
  define: { 'import.meta.env.FM_CORE_VERSION': JSON.stringify(coreVersion) },
  resolve: { conditions: ['form-making-source'] },
  plugins: [
    vue(),
    watchSourceRoots(
      fieldPackageNames.map((name) => resolve(__dirname, `../packages/${name}/src`)),
    ),
    componentStyles({ publishedUi: true }),
    tailwind(),
    elementPlusTheme(),
  ],
  build: {
    // 生产构建合并样式后统一压缩去重，减少大表单交互时的样式匹配开销。
    cssMinify: 'lightningcss',
    cssCodeSplit: true,
    rollupOptions: {
      // 将应用 CSS 设为独立入口，使 SDK 样式可以单独缓存，同时继续按组件裁剪。
      input: {
        index: resolve(__dirname, 'index.html'),
        app: resolve(__dirname, 'src/app.css'),
      },
      output: {
        // 不递归吞并未使用的依赖，避免 SDK 入口的聚合导出带入无关样式。
        onlyExplicitManualChunks: true,
        assetFileNames(asset) {
          if (asset.name === 'app.css') return 'assets/index-[hash][extname]'
          if (asset.name === 'index.css') return 'assets/form-making-[hash][extname]'
          return 'assets/[name]-[hash][extname]'
        },
        manualChunks(id, { getModuleInfo }) {
          // 只分配裁剪后实际保留的模块，不能将聚合入口里未使用的组件重新带入。
          if (!getModuleInfo(id)?.isIncluded) return
          const sdkName =
            /\/(?:packages\/|node_modules\/@form-making\/)([^/]+)\/(?!node_modules\/)/.exec(id)?.[1]
          const sdkModule = sdkName !== undefined && sdkPackages.has(sdkName)
          const cssModule = /\.css(?:\?|$)/.test(id) || id.includes('?vue&type=style')
          if (cssModule && (sdkModule || id.startsWith('/__form_making_styles__/')))
            return 'form-making'
          // 由 Rollup 按各动态入口实际使用的字段拆分，避免复用容器时加载整个字段包。
          if (sdkModule) {
            if (fieldPackageNames.some((name) => name === sdkName)) return
            if (sdkName === 'ui') return 'vendor-ui'
            if (runtimePackages.has(sdkName!)) return 'form-making-sdk'
            return 'vendor-foundation'
          }
          // 构建辅助函数随基础运行时加载，避免额外生成几个极小的共享文件。
          if (
            id === '\0commonjsHelpers.js' ||
            id === '\0plugin-vue:export-helper' ||
            id === '\0vite/preload-helper.js'
          )
            return 'vendor-ui'
          if (!id.includes('/node_modules/')) return
          // Prettier 保持原有动态导入边界，不合并到首屏依赖中。
          if (id.includes('/prettier/')) return
          // Lucide 的入口同时服务静态控件与异步候选，交给 Rollup 按实际使用拆分。
          if (id.includes('/node_modules/lucide-vue-next/')) return
          // 图标与 UI 控件共用 Vue 运行时，独立分包避免相互引用。
          if (/\/node_modules\/(?:vue|@vue)\//.test(id)) return 'vendor-vue'
          if (
            id.includes('/@codemirror/') ||
            id.includes('/@lezer/') ||
            id.includes('/codemirror/') ||
            id.includes('/w3c-keyname/') ||
            id.includes('/style-mod/') ||
            id.includes('/crelt/')
          )
            return 'vendor-editor'
          if (
            id.includes('/css-tree/') ||
            id.includes('/mdn-data/') ||
            id.includes('/source-map-js/') ||
            id.includes('/zod/') ||
            id.includes('/sortablejs/')
          )
            return 'vendor-foundation'
          // 只合并公共页面和 SDK 静态使用的依赖。某个字段库独有的第三方 UI
          // 依赖交给 Rollup 自动拆分，避免以后新增的组件库被首屏提前加载。
          const pending = [id]
          const visited = new Set<string>()
          while (pending.length) {
            const current = pending.pop()!
            if (visited.has(current)) continue
            visited.add(current)
            for (const importer of getModuleInfo(current)?.importers ?? []) {
              if (importer.startsWith(resolve(__dirname, 'src/libraries') + '/')) continue
              const importerSdk =
                /\/(?:packages\/|node_modules\/@form-making\/)([^/]+)\/(?:src|dist)\//.exec(
                  importer,
                )?.[1]
              if (importerSdk && fieldPackageNames.some((name) => name === importerSdk)) continue
              if (
                (importerSdk && sdkPackages.has(importerSdk)) ||
                importer.startsWith(resolve(__dirname, 'src') + '/')
              )
                return 'vendor-ui'
              pending.push(importer)
            }
          }
          return undefined
        },
      },
    },
  },
  // 本地字段保留源码热更新，已编译 SDK 交给 Vite 预打包其 CommonJS 依赖。
  optimizeDeps: {
    // 开发服务预构建按需组件的依赖，避免第一次切库触发整页刷新。
    include: [
      '@form-making/element-plus > element-plus/es/components/input/index',
      '@form-making/element-plus > element-plus/es/components/button/src/button2',
    ],
    exclude: ['@form-making/shadcn', '@form-making/element-plus', '@form-making/ant-design-vue'],
  },
  server: {
    host: true,
    port: 5001,
  },
})
