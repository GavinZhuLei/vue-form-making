import type { FieldSize } from '../../utils/size'

export interface DatePickerFieldProps {
  type?: 'date' | 'datetime' | 'year' | 'month' | 'dates'
  placeholder?: string
  format?: string
  valueFormat?: string
  clearable?: boolean
  readonly?: boolean
  defaultValue?: string | number | Array<string | number> | null
  size?: FieldSize
}
