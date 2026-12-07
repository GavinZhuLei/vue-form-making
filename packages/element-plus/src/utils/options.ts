export interface FieldOption {
  label: string
  value: string | number
  disabled?: boolean
}

export interface TreeFieldOption extends FieldOption {
  [key: string]: unknown
  children?: TreeFieldOption[]
}

export type OptionValue = string | number
