import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { libraryCss } from '../../scripts/vite/library-css'
import { libraryOutput } from '../../scripts/vite/library-output'

export default {
  plugins: [vue(), libraryCss(), libraryOutput()],
  build: {
    emptyOutDir: true,
    minify: 'esbuild',
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
    },
    sourcemap: false,
    rollupOptions: {
      output: (['es', 'cjs'] as const).map((format) => ({
        format,
        preserveModules: true,
        preserveModulesRoot: resolve(__dirname, 'src'),
        // 两种发布格式都直接引用组件入口，保留 Ant Design Vue 的局部加载。
        paths: (id: string) => {
          if (!id.startsWith('ant-design-vue/es/')) return id
          return format === 'es' ? id : id.replace('/es/', '/lib/')
        },
      })),
      external: (id: string) =>
        ['vue', 'lucide-vue-next', 'dayjs'].includes(id) ||
        id.startsWith('dayjs/') ||
        id.startsWith('@form-making/') ||
        id.startsWith('ant-design-vue/es/'),
    },
  },
}
