import type { FieldSize } from '../../utils/size'
import type { TreeFieldOption, OptionValue } from '../../utils/options'
import type { OptionsDataSource } from '@form-making/core'

export interface CascaderFieldProps {
  options?: TreeFieldOption[]
  placeholder?: string
  clearable?: boolean
  filterable?: boolean
  multiple?: boolean
  checkStrictly?: boolean
  collapseTags?: boolean
  maxTagCount?: number
  emitPath?: boolean
  showAllLevels?: boolean
  optionsMode?: 'dataSource'
  optionsSource?: OptionsDataSource
  defaultValue?: OptionValue | OptionValue[] | OptionValue[][] | null
  size?: FieldSize
}
