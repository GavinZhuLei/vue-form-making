import type { FieldSize } from '../../utils/size'
import type { TreeFieldOption, OptionValue } from '../../utils/options'
import type { OptionsDataSource } from '@form-making/core'

export interface TreeSelectFieldProps {
  options?: TreeFieldOption[]
  placeholder?: string
  clearable?: boolean
  filterable?: boolean
  multiple?: boolean
  checkStrictly?: boolean
  collapseTags?: boolean
  maxTagCount?: number
  defaultExpandAll?: boolean
  optionsMode?: 'dataSource'
  optionsSource?: OptionsDataSource
  defaultValue?: OptionValue | OptionValue[] | null
  size?: FieldSize
}
