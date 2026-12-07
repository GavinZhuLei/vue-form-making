export interface InputFieldProps {
  placeholder?: string
  type?: 'text' | 'password'
  clearable?: boolean
  maxLength?: number
  showCount?: boolean
  prefix?: string
  suffix?: string
  addonBefore?: string
  addonAfter?: string
  bordered?: boolean
  readonly?: boolean
  size?: 'sm' | 'md' | 'lg'
  defaultValue?: string
}
