import { MousePointerClick } from 'lucide-vue-next'
import { defineField, useFieldLocale } from '@form-making/core'
import { Select, type ButtonShape } from '@form-making/ui'
import ButtonControl from './ButtonControl.vue'
import { buttonLocale } from './locale'
import { clickEvents } from '@form-making/renderer/shared'

export interface ButtonFieldProps {
  label?: string
  /** 接入方图标目录中的稳定 ID。 */
  icon?: string
  variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link'
  shape?: ButtonShape
  /** 兼容旧 Schema；按钮实际尺寸统一由 FormItem 传入，不在字段属性面板配置。 */
  size?: 'xs' | 'sm' | 'md' | 'lg'
}

const { t } = useFieldLocale(buttonLocale)

export const buttonField = defineField<ButtonFieldProps>({
  type: 'button',
  printComponent: false,
  title: t('title'),
  icon: { kind: 'component', component: MousePointerClick },
  component: ButtonControl,
  events: clickEvents,
  bindable: false,
  defaultSchema: {
    meta: {},
    props: {
      label: t('title'),
      icon: undefined,
      variant: 'default',
      shape: 'default',
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    propsConfig: {
      label: {
        label: t('props.label'),
        section: 'props',
      },
      icon: { label: t('props.icon'), setter: 'icon' },
      variant: {
        label: t('props.variant'),
        setter: Select,
        setterProps: {
          options: [
            { label: t('variant.default'), value: 'default' },
            { label: t('variant.secondary'), value: 'secondary' },
            { label: t('variant.outline'), value: 'outline' },
            { label: t('variant.ghost'), value: 'ghost' },
            { label: t('variant.destructive'), value: 'destructive' },
            { label: t('variant.link'), value: 'link' },
          ],
        },
      },
      shape: {
        label: t('props.shape'),
        setter: 'enum',
        setterProps: {
          defaultValue: 'default',
          options: [
            { label: t('shape.default'), value: 'default' },
            { label: t('shape.circle'), value: 'circle' },
            { label: t('shape.round'), value: 'round' },
          ],
        },
      },
      // 兼容已经写入 props.size 的旧 Schema，避免被兜底推断成普通文本配置项。
      size: { visible: false },
    },
  },
})

export { default as ButtonControl } from './ButtonControl.vue'
