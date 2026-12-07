import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { libraryCss } from '../../scripts/vite/library-css'
import { libraryOutput } from '../../scripts/vite/library-output'
import { componentStyles } from '../../scripts/vite/component-styles'

export default {
  plugins: [vue(), componentStyles({ publishedUi: true }), libraryCss(), libraryOutput()],
  build: {
    emptyOutDir: true,
    minify: 'esbuild',
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      formats: ['es', 'cjs'],
      fileName: (format, entryName) => `${entryName}.${format === 'es' ? 'js' : 'cjs'}`,
    },
    sourcemap: false,
    rollupOptions: {
      output: {
        preserveModules: true,
        preserveModulesRoot: resolve(__dirname, 'src'),
      },
      external: (id: string) =>
        [
          'vue',
          '@form-making/core',
          '@form-making/ui',
          '@form-making/renderer',
          'lucide-vue-next',
        ].includes(id) ||
        id.startsWith('@form-making/core/') ||
        id.startsWith('@form-making/ui/') ||
        id.startsWith('@form-making/renderer/'),
    },
  },
}
