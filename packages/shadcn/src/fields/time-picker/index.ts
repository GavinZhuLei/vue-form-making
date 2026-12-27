import { methods } from '../../controlMethods'
import { Clock } from 'lucide-vue-next'
import { defineField, useFieldLocale } from '@form-making/core'
import { TimePicker, type TimePickerModelValue } from '@form-making/ui'
import TimePickerControl from './TimePickerControl.vue'
import TimePickerPrint from './TimePickerPrint.vue'
import { timePickerLocale } from './locale'
import { focusValueEvents } from '@form-making/renderer/shared'

export interface TimePickerFieldProps {
  format?: string
  valueFormat?: string
  hourCycle?: 12 | 24
  hourStep?: number
  minuteStep?: number
  secondStep?: number
  showNow?: boolean
  allowClear?: boolean
  readonly?: boolean
  placeholder?: string
  defaultValue?: TimePickerModelValue
}

const { t } = useFieldLocale(timePickerLocale)

/**
 * 时间选择器字段.
 *
 * - 默认使用 24 小时制，支持时、分、秒步长和“此刻”快捷操作.
 * - defaultValue 只用于填写态初始化，当前填写值仍由 FormRenderer 的 model 管理.
 * - 默认值属性复用 UI 层时间选择器，确保设计态与填写态使用相同的时间输入交互.
 */
export const timePickerField = defineField<TimePickerFieldProps>({
  type: 'timePicker',
  title: t('title'),
  icon: { kind: 'component', component: Clock },
  component: TimePickerControl,
  printComponent: TimePickerPrint,
  events: focusValueEvents,
  defaultSchema: {
    name: 'timePicker',
    meta: {
      label: t('title'),
    },
    props: {
      hourCycle: 24,
      hourStep: 1,
      minuteStep: 1,
      secondStep: 1,
      showNow: true,
      allowClear: false,
      readonly: false,
      placeholder: t('placeholder'),
      defaultValue: null,
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    methodsConfig: {
      focus: methods.focus,
      blur: methods.blur,
      open: methods.open,
      close: methods.close,
    },
    propsConfig: {
      hourCycle: {
        label: t('props.hourCycle'),
        setter: 'enum',
        setterProps: {
          options: [
            { label: t('hourCycles.twelve'), value: 12 },
            { label: t('hourCycles.twentyFour'), value: 24 },
          ],
        },
      },
      hourStep: {
        label: t('props.hourStep'),
        setter: 'number',
        setterProps: { min: 1, integer: true },
      },
      minuteStep: {
        label: t('props.minuteStep'),
        setter: 'number',
        setterProps: { min: 1, integer: true },
      },
      secondStep: {
        label: t('props.secondStep'),
        setter: 'number',
        setterProps: { min: 1, integer: true },
      },
      showNow: { label: t('props.showNow') },
      allowClear: { label: t('props.allowClear') },
      readonly: { label: t('props.readonly') },
      placeholder: { label: t('props.placeholder') },
      defaultValue: {
        label: t('props.defaultValue'),
        setter: TimePicker,
        setterProps: {
          allowClear: true,
          size: 'sm',
        },
      },
    },
    validatorsConfig: {
      required: true,
      custom: true,
    },
  },
})

export { default as TimePickerControl } from './TimePickerControl.vue'
