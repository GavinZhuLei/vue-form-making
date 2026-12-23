import { nextTick, onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'

/** 将字段配置的背景透给原生表面，不覆盖原生默认底色。 */
export function useAccordionSurface(root: Ref<HTMLElement | undefined>, source: () => unknown) {
  const background = ref(false)
  let observer: MutationObserver | undefined

  function sync() {
    const element = root.value
    if (!element) return

    const style = getComputedStyle(element)
    const configured =
      style.backgroundImage !== 'none' ||
      (style.backgroundColor !== 'rgba(0, 0, 0, 0)' && style.backgroundColor !== 'transparent')

    background.value = configured
    element.toggleAttribute('data-fm-accordion-background', configured)
    // initial 在当前容器边界阻断外层变量，触发原生背景的回退值。
    const value = configured ? 'transparent' : 'initial'
    if (element.style.getPropertyValue('--fm-accordion-surface') !== value) {
      element.style.setProperty('--fm-accordion-surface', value)
    }
  }

  onMounted(() => {
    sync()
    observer = new MutationObserver(sync)
    if (root.value)
      observer.observe(root.value, { attributes: true, attributeFilter: ['class', 'style'] })
  })

  watch(
    source,
    async () => {
      await nextTick()
      sync()
    },
    { deep: true, flush: 'post' },
  )
  onBeforeUnmount(() => observer?.disconnect())

  return background
}
