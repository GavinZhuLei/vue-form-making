import { defineField, useFieldLocale } from '@form-making/core'
import { Clock } from 'lucide-vue-next'
import TimePickerControl from './TimePickerControl.vue'
import type { TimePickerFieldProps } from './types'
import { timePickerLocale } from './locale'
import { dateFormat, isDateValue } from '../../utils/date-value'
import { focusValueEvents } from '@form-making/renderer/shared'

export type { TimePickerFieldProps } from './types'

const { t } = useFieldLocale(timePickerLocale)

export const timePickerField = defineField<TimePickerFieldProps>({
  type: 'timePicker',
  title: t('title'),
  icon: { kind: 'component', component: Clock },
  component: TimePickerControl,

  validateValue: (value, field) =>
    value === null ||
    isDateValue(value, dateFormat('time', field.props?.format as string | undefined)),

  events: focusValueEvents,
  defaultSchema: {
    name: 'timePicker',
    meta: { label: t('title') },
    props: {
      format: undefined,
      placeholder: undefined,
      clearable: true,
      hourStep: 1,
      minuteStep: 1,
      secondStep: 1,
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
      format: { label: t('props.format'), setter: 'text' },
      placeholder: { label: t('props.placeholder'), setter: 'text' },
      clearable: { label: t('props.clearable'), setter: 'boolean' },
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

export { default as TimePickerControl } from './TimePickerControl.vue'
