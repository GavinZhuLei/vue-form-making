import type { OptionsDataSource } from '@form-making/core'
import type { FieldOption } from '../../utils/options'

export interface CheckboxGroupFieldProps {
  options?: FieldOption[]
  optionsMode?: 'manual' | 'dataSource'
  optionsSource?: OptionsDataSource
  readonly?: boolean
  size?: 'sm' | 'md' | 'lg'
  defaultValue?: Array<string | number>
}
