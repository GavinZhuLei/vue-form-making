import type { OptionsDataSource } from '@form-making/core'
import type { TreeFieldOption } from '../../utils/options'

export interface TreeSelectFieldProps {
  options?: TreeFieldOption[]
  optionsMode?: 'manual' | 'dataSource'
  optionsSource?: OptionsDataSource
  placeholder?: string
  clearable?: boolean
  filterable?: boolean
  multiple?: boolean
  treeDefaultExpandAll?: boolean
  treeLine?: boolean
  maxTagCount?: number
  placement?: 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topRight'
  virtual?: boolean
  bordered?: boolean
  readonly?: boolean
  size?: 'sm' | 'md' | 'lg'
  defaultValue?: string | number | Array<string | number> | null
}
