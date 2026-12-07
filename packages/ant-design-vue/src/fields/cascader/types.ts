import type { OptionsDataSource } from '@form-making/core'
import type { TreeFieldOption } from '../../utils/options'

export interface CascaderFieldProps {
  options?: TreeFieldOption[]
  optionsMode?: 'manual' | 'dataSource'
  optionsSource?: OptionsDataSource
  placeholder?: string
  clearable?: boolean
  filterable?: boolean
  expandTrigger?: 'click' | 'hover'
  changeOnSelect?: boolean
  placement?: 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topRight'
  bordered?: boolean
  readonly?: boolean
  size?: 'sm' | 'md' | 'lg'
  defaultValue?: Array<string | number>
}
