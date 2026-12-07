export interface DateRangePickerFieldProps {
  type?: 'daterange' | 'datetimerange' | 'monthrange'
  format?: string
  placeholder?: string
  startPlaceholder?: string
  endPlaceholder?: string
  clearable?: boolean
  separator?: string
  inputReadOnly?: boolean
  bordered?: boolean
  placement?: 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topRight'
  readonly?: boolean
  size?: 'sm' | 'md' | 'lg'
  defaultValue?: [string, string] | null
}
