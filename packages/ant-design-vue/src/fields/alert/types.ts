export interface AlertFieldProps {
  label?: string
  description?: string
  type?: 'info' | 'success' | 'warning' | 'error'
  showIcon?: boolean
  banner?: boolean
  closable?: boolean
  closeText?: string
  size?: 'sm' | 'md' | 'lg'
  defaultValue?: unknown
}
