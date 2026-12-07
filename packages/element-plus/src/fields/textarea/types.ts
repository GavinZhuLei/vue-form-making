import type { FieldSize } from '../../utils/size'

export interface TextareaFieldProps {
  placeholder?: string
  rows?: number
  autosize?: boolean
  minLength?: number
  maxLength?: number
  showWordLimit?: boolean
  readonly?: boolean
  defaultValue?: string
  size?: FieldSize
}
