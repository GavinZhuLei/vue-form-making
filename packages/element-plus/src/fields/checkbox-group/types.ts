import type { OptionsDataSource } from '@form-making/core'
import type { FieldSize } from '../../utils/size'
import type { FieldOption, OptionValue } from '../../utils/options'

export interface CheckboxGroupFieldProps {
  optionsMode?: 'manual' | 'dataSource'
  optionsSource?: OptionsDataSource
  options?: FieldOption[]
  button?: boolean
  border?: boolean
  min?: number
  max?: number
  defaultValue?: OptionValue[]
  size?: FieldSize
}
