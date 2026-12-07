import type { DataSourceOption } from '@form-making/core'

export type FieldOption = Omit<DataSourceOption, 'children'>
export type TreeFieldOption = DataSourceOption
