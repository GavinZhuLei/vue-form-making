import type { FieldSize } from '../../utils/size'

export interface AlertFieldProps {
  title?: string
  description?: string
  type?: 'info' | 'success' | 'warning' | 'error'
  showIcon?: boolean
  closable?: boolean
  closeText?: string
  center?: boolean
  effect?: 'light' | 'dark'
  size?: FieldSize
}
