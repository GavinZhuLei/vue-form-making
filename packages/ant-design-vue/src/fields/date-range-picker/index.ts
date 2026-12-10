import { defineField, useFieldLocale } from '@form-making/core'
import { CalendarRange } from 'lucide-vue-next'
import DateRangePickerControl from './DateRangePickerControl.vue'
import type { DateRangePickerFieldProps } from './types'
import { dateRangePickerLocale } from './locale'
import { dateFormat, isDateValue } from '../../utils/date-value'
import { focusValueEvents } from '@form-making/renderer/shared'

export type { DateRangePickerFieldProps } from './types'

const { t } = useFieldLocale(dateRangePickerLocale)

export const dateRangePickerField = defineField<DateRangePickerFieldProps>({
  type: 'dateRangePicker',
  title: t('title'),
  icon: { kind: 'component', component: CalendarRange },
  component: DateRangePickerControl,
  valueType: 'object',

  validateValue: (value, field) =>
    value === null ||
    (Array.isArray(value) &&
      value.length === 2 &&
      value.every((entry) =>
        isDateValue(
          entry,
          dateFormat(
            (field.props?.type as string) ?? 'daterange',
            field.props?.format as string | undefined,
          ),
        ),
      )),

  events: focusValueEvents,
  defaultSchema: {
    name: 'dateRangePicker',
    meta: { label: t('title') },
    props: {
      type: 'daterange',
      format: undefined,
      placeholder: undefined,
      startPlaceholder: undefined,
      endPlaceholder: undefined,
      clearable: true,
      separator: undefined,
      inputReadOnly: false,
      bordered: true,
      placement: undefined,
      readonly: false,
      size: undefined,
      defaultValue: null,
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    propsConfig: {
      type: {
        label: t('props.type'),
        setter: 'enum',
        setterProps: {
          options: ['daterange', 'datetimerange', 'monthrange'].map((value) => ({
            label: value,
            value,
          })),
        },
      },
      format: { label: t('props.format'), setter: 'text' },
      placeholder: { label: t('props.placeholder'), setter: 'text' },
      startPlaceholder: { label: t('props.startPlaceholder'), setter: 'text' },
      endPlaceholder: { label: t('props.endPlaceholder'), setter: 'text' },
      clearable: { label: t('props.clearable'), setter: 'boolean' },
      separator: { label: t('props.separator'), setter: 'text' },
      inputReadOnly: { label: t('props.inputReadOnly'), setter: 'boolean' },
      bordered: { label: t('props.bordered'), setter: 'boolean' },
      placement: {
        label: t('props.placement'),
        setter: 'enum',
        setterProps: {
          options: ['bottomLeft', 'bottomRight', 'topLeft', 'topRight'].map((value) => ({
            label: value,
            value,
          })),
        },
      },
      readonly: { label: t('props.readonly'), setter: 'boolean' },
      size: { visible: false },
    },
    validatorsConfig: { required: true, custom: true },
  },
})

export { default as DateRangePickerControl } from './DateRangePickerControl.vue'
