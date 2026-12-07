import type { FieldSize } from '../../utils/size'

export interface ColorPickerFieldProps {
  showAlpha?: boolean
  colorFormat?: 'hex' | 'rgb' | 'hsl' | 'hsv'
  predefine?: string[]
  defaultValue?: string | null
  size?: FieldSize
}
