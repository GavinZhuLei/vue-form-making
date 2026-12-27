import { methods } from '../../controlMethods'
import { CalendarRange } from 'lucide-vue-next'
import { defineField, useFieldLocale } from '@form-making/core'
import { focusValueEvents, isObjectRecord, isOptionValue } from '@form-making/renderer/shared'
import {
  DatePicker,
  formatDatePickerValue,
  type DatePickerProps,
  type PickerScalar,
} from '@form-making/ui'
import {
  datePickerCommonPropsConfig,
  datePickerKind,
  type DatePickerCommonFieldProps,
} from '../date-picker/design'
import DateRangePickerControl from './DateRangePickerControl.vue'
import DateRangePickerPrint from './DateRangePickerPrint.vue'
import { dateRangePickerLocale } from './locale'

interface DateRangePickerFieldProps
  extends
    DatePickerCommonFieldProps,
    Pick<DatePickerProps, 'format' | 'valueFormat' | 'minDate' | 'maxDate' | 'maxRangeDays'> {
  startPlaceholder?: string
  endPlaceholder?: string
  defaultValue?: [PickerScalar, PickerScalar] | null
}

const { t } = useFieldLocale(dateRangePickerLocale)

export const dateRangePickerField = defineField<DateRangePickerFieldProps>({
  type: 'dateRangePicker',
  valueType: 'object',

  validateValue: (value, field) => {
    if (value === null) return true
    if (
      !Array.isArray(value) ||
      value.length !== 2 ||
      !isOptionValue(value[0]) ||
      !isOptionValue(value[1])
    )
      return false

    const options = { ...field.props, mode: 'range' } as const

    // 赋值校验没有语言上下文，沿用日期控件支持的两种日期解析语言。
    return (
      formatDatePickerValue(value, options).length === 2 ||
      formatDatePickerValue(value, options, 'en-US').length === 2
    )
  },

  title: t('title'),
  icon: { kind: 'component', component: CalendarRange },
  component: DateRangePickerControl,
  printComponent: DateRangePickerPrint,
  events: focusValueEvents,
  defaultSchema: {
    name: 'dateRangePicker',
    meta: { label: t('title') },
    props: {
      picker: 'date',
      showTime: false,
      startPlaceholder: t('startPlaceholder'),
      endPlaceholder: t('endPlaceholder'),
      allowClear: false,
      readonly: false,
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
      ...datePickerCommonPropsConfig,
      startPlaceholder: { label: t('props.startPlaceholder') },
      endPlaceholder: { label: t('props.endPlaceholder') },
      defaultValue: {
        label: t('props.defaultValue'),
        setter: DatePicker,
        setterProps: {
          allowClear: true,
          size: 'sm',
          mode: 'range',
          picker: datePickerKind,

          showTime: ({ field }) => {
            const showTime = field.props?.showTime

            return isObjectRecord(showTime)
              ? (showTime as Record<string, unknown>)
              : showTime === true
          },

          format: ({ field }) =>
            typeof field.props?.format === 'string' ? field.props.format : undefined,

          valueFormat: ({ field }) =>
            typeof field.props?.valueFormat === 'string' ? field.props.valueFormat : undefined,
        },
      },
    },
    validatorsConfig: {
      required: true,
      custom: true,
    },
  },
})

export { DateRangePickerControl }
