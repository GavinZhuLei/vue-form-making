import type { FieldSize } from '../../utils/size'

export interface SliderFieldProps {
  min?: number
  max?: number
  step?: number
  showInput?: boolean
  showStops?: boolean
  showTooltip?: boolean
  defaultValue?: number
  size?: FieldSize
}
