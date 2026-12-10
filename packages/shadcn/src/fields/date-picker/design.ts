import { useFieldLocale, type PanelConfig, type PanelConfigContext } from '@form-making/core'
import type { DatePickerKind, DatePickerProps } from '@form-making/ui'
import { datePickerLocale } from './locale'

export type DatePickerCommonFieldProps = Pick<
  DatePickerProps,
  'picker' | 'showTime' | 'allowClear' | 'readonly'
>

const { t } = useFieldLocale(datePickerLocale)

export const datePickerCommonPropsConfig = {
  picker: {
    label: t('props.picker'),
    setter: 'enum',
    setterProps: {
      options: [
        { label: t('kinds.date'), value: 'date' },
        { label: t('kinds.week'), value: 'week' },
        { label: t('kinds.month'), value: 'month' },
        { label: t('kinds.quarter'), value: 'quarter' },
        { label: t('kinds.year'), value: 'year' },
      ],
    },
  },
  showTime: { label: t('props.showTime') },
  allowClear: { label: t('props.allowClear') },
  readonly: { label: t('props.readonly') },
} satisfies PanelConfig<DatePickerCommonFieldProps>

export function datePickerKind({ field }: PanelConfigContext): DatePickerKind {
  const picker = field.props?.picker

  return picker === 'week' || picker === 'month' || picker === 'quarter' || picker === 'year'
    ? picker
    : 'date'
}

export function datePickerShowTime({ field }: PanelConfigContext): boolean {
  return field.props?.showTime === true
}
