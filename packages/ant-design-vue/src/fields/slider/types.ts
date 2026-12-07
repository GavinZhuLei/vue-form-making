export interface SliderFieldProps {
  min?: number
  max?: number
  step?: number
  reverse?: boolean
  dots?: boolean
  tooltipOpen?: boolean
  tooltipPlacement?: 'top' | 'bottom' | 'left' | 'right'
  readonly?: boolean
  size?: 'sm' | 'md' | 'lg'
  defaultValue?: number
}
