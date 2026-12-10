import { computed, normalizeClass, normalizeStyle, useAttrs, type StyleValue } from 'vue'
import { resolvePrimaryVars, useConfigProvider } from '@form-making/ui/provider'
import '@form-making/ui/base.css'
import 'element-plus/theme-chalk/dark/css-vars.css'
import '../styles/elementTheme.css'

/** 浮层脱离原 DOM 后，仍按同一 Provider 的主色与明暗状态生成原生变量。 */
export function useElementTheme() {
  const { primary, resolvedTheme } = useConfigProvider()
  const themeClass = computed(() => ['fm-element-theme', { dark: resolvedTheme.value === 'dark' }])
  const themeStyle = computed(() => {
    const dark = resolvedTheme.value === 'dark'
    const colors = primary.value
      ? resolvePrimaryVars(primary.value, resolvedTheme.value)
      : undefined
    const variables: Record<string, string> = {
      '--el-color-primary': 'var(--primary)',
      '--el-color-primary-dark-2': `color-mix(in srgb, var(--el-color-primary), ${dark ? 'white' : 'black'} 20%)`,
    }
    if (colors) {
      variables['--primary'] = colors.bg
      variables['--primary-foreground'] = colors.fg
    }
    for (const level of [3, 5, 7, 8, 9]) {
      variables[`--el-color-primary-light-${level}`] =
        `color-mix(in srgb, var(--el-color-primary), ${dark ? 'var(--el-bg-color)' : 'white'} ${level * 10}%)`
    }

    return variables
  })

  return { themeClass, themeStyle }
}

/** 原生浮层统一透传主题，同时保留调用方追加的弹层 class 和 style。 */
export function useElementPopperTheme() {
  const theme = useElementTheme()
  const attrs = useAttrs()

  return {
    ...theme,

    // 每次渲染读取最新 attrs，避免只修改透传属性时复用旧配置。
    popperProps: (): { popperClass: string; popperStyle: StyleValue } => ({
      popperClass: normalizeClass([
        attrs.popperClass,
        attrs['popper-class'],
        theme.themeClass.value,
      ]),
      popperStyle: normalizeStyle([
        theme.themeStyle.value,
        attrs.popperStyle,
        attrs['popper-style'],
      ]),
    }),
  }
}
