import type { FieldSize } from '../../utils/size'

export interface RateFieldProps {
  max?: number
  allowHalf?: boolean
  clearable?: boolean
  showScore?: boolean
  showText?: boolean
  defaultValue?: number
  size?: FieldSize
}
