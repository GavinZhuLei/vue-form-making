import type { OptionsDataSource } from '@form-making/core'
import type { FieldSize } from '../../utils/size'
import type { FieldOption, OptionValue } from '../../utils/options'

export interface SelectFieldProps {
  optionsMode?: 'manual' | 'dataSource'
  optionsSource?: OptionsDataSource
  options?: FieldOption[]
  placeholder?: string
  clearable?: boolean
  filterable?: boolean
  multiple?: boolean
  maxCount?: number
  collapseTags?: boolean
  maxTagCount?: number
  defaultValue?: OptionValue | OptionValue[] | null
  size?: FieldSize
}
