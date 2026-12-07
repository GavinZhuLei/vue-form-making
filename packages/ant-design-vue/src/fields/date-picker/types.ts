export interface DatePickerFieldProps {
  type?: 'date' | 'datetime' | 'year' | 'month'
  format?: string
  placeholder?: string
  clearable?: boolean
  showToday?: boolean
  showNow?: boolean
  inputReadOnly?: boolean
  bordered?: boolean
  placement?: 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topRight'
  readonly?: boolean
  size?: 'sm' | 'md' | 'lg'
  defaultValue?: string | null
}
