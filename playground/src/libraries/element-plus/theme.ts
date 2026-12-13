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

      const palettes = primaryPresets.flatMap(({ key, light, dark }) => {
        const selector = `.playground-element-plus[data-primary-key="${key}"]`

        return [
          `${selector} { @include primary-palette(${light.primary}, false); }`,
          `html.dark ${selector} { @include primary-palette(${dark.primary}, true); }`,
        ]
      })

      // 一次加载 Element Plus 的 Sass 模块，逐个重算各预设的原生主色色阶。
      const generated = compileString(
        `
          @use 'sass:color';
          @use 'sass:map';
          @use 'sass:math';
          @use 'element-plus/theme-chalk/src/common/var' as light;
          @use 'element-plus/theme-chalk/src/dark/var' as dark;
          @use 'element-plus/theme-chalk/src/mixins/var' as vars;

          @mixin primary-palette($color, $dark-mode) {
            $primary: color.to-gamut(color.to-space($color, rgb), $space: rgb, $method: clip);
            $primary-rgb: rgb(
              math.round(color.channel($primary, 'red')),
              math.round(color.channel($primary, 'green')),
              math.round(color.channel($primary, 'blue'))
            );
            light.$colors: map.set(light.$colors, 'primary', ('base': $primary-rgb));

            @if $dark-mode {
              dark.$colors: map.set(dark.$colors, 'primary', ('base': $primary-rgb));
              @each $level in (3, 5, 7, 8, 9) {
                @include dark.set-color-mix-level('primary', $level, 'light', map.get(dark.$bg-color, ''));
              }
              @include dark.set-color-mix-level('primary', 2, 'dark', light.$color-white);
              @include vars.set-css-color-type(dark.$colors, 'primary');
            } @else {
              @each $level in (3, 5, 7, 8, 9) {
                @include light.set-color-mix-level('primary', $level, 'light', light.$color-white);
              }
              @include light.set-color-mix-level('primary', 2, 'dark', light.$color-black);
              @include vars.set-css-color-type(light.$colors, 'primary');
            }
            @include vars.set-css-color-rgb('primary');
          }

          ${palettes.join('\n')}
        `,
        { loadPaths: [loadPath], quietDeps: true },
      )

      return `${css}\n${generated.css}`
    },
  }
}
