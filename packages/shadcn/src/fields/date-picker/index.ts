import { methods } from '../../controlMethods'
import { CalendarDays } from 'lucide-vue-next'
import { defineField, useFieldLocale, type PanelConfigContext } from '@form-making/core'
import { focusValueEvents, isOptionValue, isOptionValueArray } from '@form-making/renderer/shared'
import { DatePicker, type DatePickerModelValue } from '@form-making/ui'
import DatePickerControl from './DatePickerControl.vue'
import DatePickerPrint from './DatePickerPrint.vue'
import {
  datePickerCommonPropsConfig,
  datePickerKind,
  datePickerShowTime,
  type DatePickerCommonFieldProps,
} from './design'
import { datePickerLocale } from './locale'

export interface DatePickerFieldProps extends DatePickerCommonFieldProps {
  mode?: 'single' | 'multiple'
  placeholder?: string
  maxTagCount?: number
  defaultValue?: DatePickerModelValue
}

const { t } = useFieldLocale(datePickerLocale)

function datePickerMode({ field }: PanelConfigContext): 'single' | 'multiple' {
  return field.props?.mode === 'multiple' ? 'multiple' : 'single'
}

function supportsTime(context: PanelConfigContext): boolean {
  return datePickerMode(context) === 'single'
}

/**
 * 日期选择器字段.
 *
 * - 支持单日期、多日期以及日期粒度切换；日期时间通过 showTime 开启。
 * - defaultValue 只用于填写态初始化，当前填写值仍由 FormRenderer 的 model 管理.
 * - 默认值属性复用 UI 层日期选择器，确保设计态与填写态使用相同的日期格式交互.
 */
export const datePickerField = defineField<DatePickerFieldProps>({
  type: 'datePicker',

  validateValue: (value, field) =>
    value === null ||
    (field.props?.mode === 'multiple' ? isOptionValueArray(value) : isOptionValue(value)),

  valueType: (field) =>
    field.props?.mode === 'multiple'
      ? 'object'
      : field.props?.valueFormat === 'timestamp'
        ? 'number'
        : 'string',

  title: t('title'),
  icon: { kind: 'component', component: CalendarDays },
  component: DatePickerControl,
  printComponent: DatePickerPrint,
  events: focusValueEvents,
  defaultSchema: {
    name: 'datePicker',
    meta: {
      label: t('title'),
    },
    props: {
      mode: 'single',
      picker: 'date',
      showTime: false,
      placeholder: t('placeholder'),
      allowClear: false,
      readonly: false,
      maxTagCount: 1,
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
      mode: {
        label: t('props.mode'),
        setter: 'enum',
        setterProps: {
          options: [
            { label: t('modes.single'), value: 'single' },
            { label: t('modes.multiple'), value: 'multiple' },
          ],
        },
      },
      ...datePickerCommonPropsConfig,
      showTime: { ...datePickerCommonPropsConfig.showTime, visible: supportsTime },
      placeholder: { label: t('props.placeholder') },
      maxTagCount: {
        label: t('props.maxTagCount'),
        setter: 'number',
        setterProps: { min: 1, integer: true },
      },
      defaultValue: {
        label: t('props.defaultValue'),
        setter: DatePicker,
        setterProps: {
          allowClear: true,
          size: 'sm',
          mode: datePickerMode,
          picker: datePickerKind,

          showTime: (context) => supportsTime(context) && datePickerShowTime(context),
        },
      },
    },
    validatorsConfig: {
      required: true,
      custom: true,
    },
  },
})

export { default as DatePickerControl } from './DatePickerControl.vue'
