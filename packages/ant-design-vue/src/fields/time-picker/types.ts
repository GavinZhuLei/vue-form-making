export interface TimePickerFieldProps {
  format?: string
  placeholder?: string
  clearable?: boolean
  hourStep?: number
  minuteStep?: number
  secondStep?: number
  showNow?: boolean
  inputReadOnly?: boolean
  bordered?: boolean
  placement?: 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topRight'
  readonly?: boolean
  size?: 'sm' | 'md' | 'lg'
  defaultValue?: string | null
}
