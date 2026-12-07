import { Star } from 'lucide-vue-next'
import { defineField, useFieldLocale } from '@form-making/core'
import type { RateSize } from '@form-making/ui'
import RateControl from './RateControl.vue'
import { rateLocale } from './locale'
import { valueEvents } from '@form-making/renderer/shared'

export interface RateFieldProps {
  count?: number
  allowHalf?: boolean
  allowClear?: boolean
  readonly?: boolean
  size?: RateSize
  /** 评分默认值；支持半星时可以使用 0.5 的倍数。 */
  defaultValue?: number
}

const { t } = useFieldLocale(rateLocale)

/**
 * 评分字段.
 *
 * - count / allowHalf / allowClear / readonly 是字段自身的配置；公共 disabled
 *   仍由 FieldNode.state.disabled 统一控制，不写入 props.
 * - size 接受控件的项目尺寸，通常由 Form / ConfigProvider 的尺寸默认值统一下发.
 */
export const rateField = defineField<RateFieldProps>({
  type: 'rate',
  valueType: 'number',
  title: t('title'),
  icon: { kind: 'component', component: Star },
  component: RateControl,
  events: valueEvents,
  defaultSchema: {
    name: 'rate',
    meta: {
      label: t('title'),
    },
    props: {
      count: 5,
      allowHalf: false,
      allowClear: true,
      readonly: false,
      defaultValue: 0,
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    propsConfig: {
      count: {
        label: t('props.count'),
        setter: 'number',
        setterProps: { min: 1, integer: true },
      },
      allowHalf: { label: t('props.allowHalf') },
      allowClear: { label: t('props.allowClear') },
      readonly: { label: t('props.readonly') },
      defaultValue: {
        label: t('props.defaultValue'),
        setter: 'number',
        setterProps: { min: 0, restoreDefaultOnEmpty: true, defaultValue: 0 },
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

export { default as RateControl } from './RateControl.vue'
