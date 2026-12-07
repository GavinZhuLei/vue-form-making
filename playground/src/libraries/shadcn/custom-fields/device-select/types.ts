import type { UiSize } from '@form-making/ui'

export interface DeviceSelectProps {
  options?: Array<{ label: string; value: string }>
  placeholder?: string
  clearable?: boolean
  mobileTitle?: string
  defaultValue?: string | null
}

export interface DeviceSelectControlProps {
  modelValue?: string | null
  options?: Array<{ label: string; value: string }>
  placeholder?: string
  disabled?: boolean
  size?: UiSize
}
