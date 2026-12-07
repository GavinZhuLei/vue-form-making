import type { FieldSize } from '../../utils/size'

export interface NumberInputFieldProps {
  min?: number
  max?: number
  step?: number
  stepStrictly?: boolean
  precision?: number
  controls?: boolean
  controlsPosition?: '' | 'right'
  placeholder?: string
  readonly?: boolean
  defaultValue?: number | null
  size?: FieldSize
}
