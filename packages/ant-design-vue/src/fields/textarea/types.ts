export interface TextareaFieldProps {
  placeholder?: string
  clearable?: boolean
  maxLength?: number
  rows?: number
  autoSize?: boolean
  minRows?: number
  maxRows?: number
  showCount?: boolean
  bordered?: boolean
  readonly?: boolean
  size?: 'sm' | 'md' | 'lg'
  defaultValue?: string
}
