import { defineField, useFieldLocale } from '@form-making/core'
import { CalendarDays } from 'lucide-vue-next'
import DatePickerControl from './DatePickerControl.vue'
import type { DatePickerFieldProps } from './types'
import { datePickerLocale } from './locale'
import { dateFormat, isDateValue } from '../../utils/date-value'
import { focusValueEvents } from '@form-making/renderer/shared'

export type { DatePickerFieldProps } from './types'

const { t } = useFieldLocale(datePickerLocale)

export const datePickerField = defineField<DatePickerFieldProps>({
  type: 'datePicker',
  title: t('title'),
  icon: { kind: 'component', component: CalendarDays },
  component: DatePickerControl,

  validateValue: (value, field) =>
    value === null ||
    isDateValue(
      value,
      dateFormat(
        (field.props?.type as string) ?? 'date',
        field.props?.format as string | undefined,
      ),
    ),

  events: focusValueEvents,
  defaultSchema: {
    name: 'datePicker',
    meta: { label: t('title') },
    props: {
      type: 'date',
      format: undefined,
      placeholder: undefined,
      clearable: true,
      showToday: true,
      showNow: undefined,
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
          options: ['date', 'datetime', 'year', 'month'].map((value) => ({ label: value, value })),
        },
      },
      format: { label: t('props.format'), setter: 'text' },
      placeholder: { label: t('props.placeholder'), setter: 'text' },
      clearable: { label: t('props.clearable'), setter: 'boolean' },
      showToday: { label: t('props.showToday'), setter: 'boolean' },
      showNow: { label: t('props.showNow'), setter: 'boolean' },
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

export { default as DatePickerControl } from './DatePickerControl.vue'
