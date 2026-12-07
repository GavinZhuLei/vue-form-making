import { resolve } from 'node:path'
import { compileString } from 'sass'
import { normalizePath, type Plugin } from 'vite'
import { primaryPresets } from '../../primary-presets'

export function elementPlusTheme(): Plugin {
  let stylesheet: string
  let loadPath: string

  return {
    name: 'playground-element-plus-theme',
    enforce: 'pre',
    configResolved({ root }) {
      stylesheet = normalizePath(resolve(root, 'src/libraries/element-plus/theme.css'))
      loadPath = resolve(root, 'node_modules')
    },
    transform(css, id) {
      if (id.split('?')[0] !== stylesheet) return

      const palettes = primaryPresets.flatMap(({ key, light, dark = light }) => {
        const selector = `.playground-element-plus[data-primary-key="${key}"]`
        return (
          [
            [selector, light, 'light'],
            [`html.dark ${selector}`, dark, 'dark'],
          ] as const
        ).map(
          ([scope, color, mode]) =>
            // 每次编译独立配置 Sass 模块，只输出官方生成的主色变量。
            compileString(
              `
              @use 'element-plus/theme-chalk/src/common/var' as light with (
                $colors: ('primary': ('base': ${color}))
              );
              @use 'element-plus/theme-chalk/src/dark/var' as dark;
              @use 'element-plus/theme-chalk/src/mixins/var' as vars;

              ${scope} {
                @include vars.set-css-color-type(${mode}.$colors, 'primary');
                @include vars.set-css-color-rgb('primary');
              }
            `,
              { loadPaths: [loadPath], quietDeps: true },
            ).css,
        )
      })

      return [css, ...palettes].join('\n')
    },
  }
}
