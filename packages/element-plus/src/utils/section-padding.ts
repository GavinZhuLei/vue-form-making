import type { ObjectDirective } from 'vue'
import { STYLE_SHEET_CHANGE_EVENT } from '@form-making/renderer/shared'

const cleanups = new WeakMap<HTMLElement, () => void>()

/** 从真实元素读取最终级联值；不覆盖作者声明的 padding。 */
export const vSectionPadding: ObjectDirective<HTMLElement> = {
  mounted(element) {
    const view = element.ownerDocument.defaultView
    if (!view) return

    let disposed = false
    let pending = false
    let signature = ''

    function sync() {
      pending = false
      if (disposed) return

      const css = view!.getComputedStyle(element)
      const values = [css.paddingTop, css.paddingRight, css.paddingBottom, css.paddingLeft]
      const next = values.join(' ')
      if (
        next === signature &&
        ['top', 'right', 'bottom', 'left'].every(
          (side, index) =>
            element.style.getPropertyValue(`--fm-section-padding-${side}`) === values[index],
        )
      )
        return

      signature = next
      for (const [index, side] of ['top', 'right', 'bottom', 'left'].entries())
        element.style.setProperty(`--fm-section-padding-${side}`, values[index]!)
    }

    function schedule() {
      if (pending || disposed) return

      pending = true
      if (typeof view!.requestAnimationFrame === 'function') view!.requestAnimationFrame(sync)
      else queueMicrotask(sync)
    }

    const resize = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(schedule)

    resize?.observe(element)
    const mutations = new MutationObserver(schedule)

    // 祖先的 class、style 和状态属性可能改变条件规则或继承的变量。
    for (let current: HTMLElement | null = element; current; current = current.parentElement)
      mutations.observe(current, { attributes: true })

    const events = [
      'pointerenter',
      'pointerleave',
      'focusin',
      'focusout',
      'transitionend',
      'animationend',
    ]

    for (const event of events) element.addEventListener(event, schedule)

    view.addEventListener('resize', schedule)
    element.ownerDocument.addEventListener(STYLE_SHEET_CHANGE_EVENT, schedule)
    sync()
    cleanups.set(element, () => {
      disposed = true
      resize?.disconnect()
      mutations.disconnect()
      for (const event of events) element.removeEventListener(event, schedule)

      view.removeEventListener('resize', schedule)
      element.ownerDocument.removeEventListener(STYLE_SHEET_CHANGE_EVENT, schedule)
    })
  },

  unmounted(element) {
    cleanups.get(element)?.()
    cleanups.delete(element)
  },
}
