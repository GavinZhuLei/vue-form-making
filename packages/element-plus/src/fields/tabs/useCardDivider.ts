import { watch, type Ref } from 'vue'
import type { TabsFieldProps } from './types'

/** 分隔线在激活标签处真实断开，不使用背景色遮挡，支持透明和渐变背景。 */
export function useCardDivider(
  root: Ref<HTMLElement | undefined>,
  type: () => TabsFieldProps['type'],
  position: () => TabsFieldProps['tabPosition'],
  active: () => string | undefined,
): void {
  watch(
    [root, type, position, active],
    ([element, variant, side], _, onCleanup) => {
      if (!element || variant !== 'card') return

      let frame = 0
      const header = element.querySelector<HTMLElement>('.fm-element-tabs > .el-tabs__header')
      if (!header) return

      const measure = () => {
        cancelAnimationFrame(frame)
        frame = requestAnimationFrame(() => {
          const vertical = side === 'left' || side === 'right'
          const item = header.querySelector<HTMLElement>('.el-tabs__item.is-active')
          const viewport = header.querySelector<HTMLElement>('.el-tabs__nav-scroll')
          let start = 0
          let end = 0
          if (item && viewport) {
            const origin = header.getBoundingClientRect()
            const bounds = item.getBoundingClientRect()
            const clip = viewport.getBoundingClientRect()
            const offset = vertical ? origin.top : origin.left
            const length = vertical ? origin.height : origin.width

            start = Math.max(
              0,
              Math.min(
                length,
                Math.max(vertical ? bounds.top : bounds.left, vertical ? clip.top : clip.left) -
                  offset,
              ),
            )
            end = Math.max(
              start,
              Math.min(
                length,
                Math.min(
                  vertical ? bounds.bottom : bounds.right,
                  vertical ? clip.bottom : clip.right,
                ) - offset,
              ),
            )
            resize?.observe(item)
            resize?.observe(viewport)
          }
          for (const [key, value] of [
            ['--fm-tab-gap-start', `${start}px`],
            ['--fm-tab-gap-end', `${end}px`],
          ]) {
            if (header.style.getPropertyValue(key!) !== value)
              header.style.setProperty(key!, value!)
          }
        })
      }

      const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : undefined

      resize?.observe(header)
      const mutation = new MutationObserver(measure)

      mutation.observe(header, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ['class', 'style'],
      })
      element.addEventListener('scroll', measure, true)
      measure()
      onCleanup(() => {
        cancelAnimationFrame(frame)
        resize?.disconnect()
        mutation.disconnect()
        element.removeEventListener('scroll', measure, true)
        header.style.removeProperty('--fm-tab-gap-start')
        header.style.removeProperty('--fm-tab-gap-end')
      })
    },
    { flush: 'post' },
  )
}
