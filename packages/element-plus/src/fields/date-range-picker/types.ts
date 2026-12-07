import type { FieldSize } from '../../utils/size'

export interface DateRangePickerFieldProps {
  type?: 'daterange' | 'datetimerange' | 'monthrange'
  startPlaceholder?: string
  endPlaceholder?: string
  unlinkPanels?: boolean
  format?: string
  valueFormat?: string
  clearable?: boolean
  readonly?: boolean
  defaultValue?: Array<string | number> | null
  size?: FieldSize
}
