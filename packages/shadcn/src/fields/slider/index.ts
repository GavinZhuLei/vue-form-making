import { SlidersHorizontal } from 'lucide-vue-next'
import { defineField, useFieldLocale } from '@form-making/core'
import SliderControl from './SliderControl.vue'
import { sliderLocale } from './locale'
import { valueEvents } from '@form-making/renderer/shared'

export interface SliderFieldProps {
  min?: number
  max?: number
  step?: number
  orientation?: 'horizontal' | 'vertical'
  size?: 'xs' | 'sm' | 'md' | 'lg'
  /** 滑块默认值；内置字段始终初始化为 0。 */
  defaultValue?: number
}

const { t } = useFieldLocale(sliderLocale)

/**
 * 滑块字段 (单值).
 *
 * - 与数字输入字段同构: 都是 min / max / step / defaultValue 的数值控件,
 *   区别在于视觉呈现为可拖拽滑块，更适合连续区间选择 (如音量 / 透明度).
 * - 范围 (min / max) 是滑块的核心语义，故给默认值 0 / 100；滑块默认值始终初始化为 0，
 *   属性面板清空后也显式恢复为 0.
 * - orientation 由 designer 内置 design 的 propsConfig 兜底提供 EnumSetter,
 *   一期只支持单值滑块，不暴露 range (数组值) 入参，避免数组 setter 复杂度.
 * - 控件自身的补充说明走 meta.helpText (帮助文案), 由 FormItem 统一渲染.
 */
export const sliderField = defineField<SliderFieldProps>({
  type: 'slider',
  valueType: 'number',
  title: t('title'),
  icon: { kind: 'component', component: SlidersHorizontal },
  component: SliderControl,
  events: valueEvents,
  defaultSchema: {
    name: 'slider',
    meta: {
      label: t('title'),
    },
    props: {
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 0,
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    propsConfig: {
      min: { label: t('props.min'), setter: 'number' },
      max: { label: t('props.max'), setter: 'number' },
      step: { label: t('props.step'), setter: 'number' },
      defaultValue: {
        label: t('props.defaultValue'),
        setter: 'number',
        setterProps: { restoreDefaultOnEmpty: true, defaultValue: 0 },
      },
    },
    validatorsConfig: {
      required: true,
      min: true,
      max: true,
      custom: true,
    },
  },
})

export { default as SliderControl } from './SliderControl.vue'
