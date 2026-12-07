import type { FieldSize } from '../../utils/size'

export interface TimePickerFieldProps {
  placeholder?: string
  format?: string
  valueFormat?: string
  clearable?: boolean
  readonly?: boolean
  defaultValue?: string | number | null
  size?: FieldSize
}
