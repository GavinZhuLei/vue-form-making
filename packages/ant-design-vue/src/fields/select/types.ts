import type { OptionsDataSource } from '@form-making/core'
import type { FieldOption } from '../../utils/options'

export interface SelectFieldProps {
  options?: FieldOption[]
  optionsMode?: 'manual' | 'dataSource'
  optionsSource?: OptionsDataSource
  multiple?: boolean
  filterable?: boolean
  clearable?: boolean
  placeholder?: string
  maxTagCount?: number
  maxTagTextLength?: number
  placement?: 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topRight'
  listHeight?: number
  virtual?: boolean
  bordered?: boolean
  readonly?: boolean
  size?: 'sm' | 'md' | 'lg'
  defaultValue?: string | number | Array<string | number> | null
}
