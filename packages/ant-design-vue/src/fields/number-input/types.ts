export interface NumberInputFieldProps {
  placeholder?: string
  min?: number
  max?: number
  step?: number
  precision?: number
  controls?: boolean
  keyboard?: boolean
  bordered?: boolean
  readonly?: boolean
  size?: 'sm' | 'md' | 'lg'
  defaultValue?: number | null
}
