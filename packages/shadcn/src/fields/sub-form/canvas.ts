import { defineComponent, h, type Component } from 'vue'
import SubFormCanvas from './SubFormCanvas.vue'

/** 基础子表与高级子表共用画布结构；调用方扩展时直接提供自己的 canvasComponent。 */
export function createSubFormCanvas(variant: 'inline' | 'dialog') {
  return defineComponent({
    name: `Fm${variant[0]!.toUpperCase()}${variant.slice(1)}SubFormCanvas`,
    inheritAttrs: false,

    setup(_, { attrs, slots }) {
      const canvas: Component = (() => {
        return SubFormCanvas
      })()

      return () => h(canvas, { ...attrs, variant }, slots)
    },
  })
}
