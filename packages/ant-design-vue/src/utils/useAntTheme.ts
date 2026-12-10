import { computed, getCurrentInstance, nextTick, onMounted, ref, watch } from 'vue'
import theme from 'ant-design-vue/es/theme'
import { resolvePrimaryVars, useConfigProvider } from '@form-making/ui/provider'

/** 原生颜色算法需要具体颜色，不能直接接收 CSS var 或 oklch。 */
export function useAntTheme() {
  const ui = useConfigProvider()
  const instance = getCurrentInstance()
  const primaryColor = ref<string>()

  onMounted(() => {
    watch(
      [ui.primary, ui.resolvedTheme],
      async () => {
        await nextTick()
        // 原生 Provider 可能留下脱离 DOM 的 Fragment 锚点，沿宿主组件查找实际作用域。
        let owner = instance
        let host: Element | undefined

        while (owner && !host) {
          const root = owner.vnode.el

          host = root instanceof Element ? root : root?.parentElement
          owner = owner.parent
        }

        host ??= document.documentElement
        const source = ui.primary.value
          ? resolvePrimaryVars(ui.primary.value, ui.resolvedTheme.value).bg
          : getComputedStyle(host).getPropertyValue('--primary').trim()
        if (!source) {
          primaryColor.value = undefined

          return
        }

        const canvas = document.createElement('canvas')

        canvas.width = canvas.height = 1
        const context = canvas.getContext('2d')
        if (!context) return

        // 在当前 Provider 的 DOM 作用域中解析变量，再交给 Canvas 转换颜色空间。
        const probe = document.createElement('span')

        probe.hidden = true
        probe.style.color = source
        host.appendChild(probe)
        try {
          context.fillStyle = getComputedStyle(probe).color
        } finally {
          probe.remove()
        }

        context.fillRect(0, 0, 1, 1)
        const [r, g, b] = context.getImageData(0, 0, 1, 1).data

        primaryColor.value = `rgb(${r}, ${g}, ${b})`
      },
      { immediate: true },
    )
  })

  return computed(() => ({
    algorithm: ui.resolvedTheme.value === 'dark' ? theme.darkAlgorithm : theme.defaultAlgorithm,
    token: primaryColor.value ? { colorPrimary: primaryColor.value } : undefined,
  }))
}

export function useAntSize(size: () => 'sm' | 'md' | 'lg' | undefined) {
  const ui = useConfigProvider()

  return computed(() => {
    const current = size() ?? ui.size.value

    return current === 'xs' || current === 'sm' ? 'small' : current === 'lg' ? 'large' : 'middle'
  })
}
