import type { OptionsDataSource } from '@form-making/core'
import type { FieldSize } from '../../utils/size'
import type { FieldOption, OptionValue } from '../../utils/options'

export interface RadioGroupFieldProps {
  optionsMode?: 'manual' | 'dataSource'
  optionsSource?: OptionsDataSource
  options?: FieldOption[]
  button?: boolean
  border?: boolean
  defaultValue?: OptionValue | null
  size?: FieldSize
}
