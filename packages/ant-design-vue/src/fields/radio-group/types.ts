import type { OptionsDataSource } from '@form-making/core'
import type { FieldOption } from '../../utils/options'

export interface RadioGroupFieldProps {
  options?: FieldOption[]
  optionsMode?: 'manual' | 'dataSource'
  optionsSource?: OptionsDataSource
  optionType?: 'default' | 'button'
  buttonStyle?: 'outline' | 'solid'
  readonly?: boolean
  size?: 'sm' | 'md' | 'lg'
  defaultValue?: string | number | null
}
