export interface ButtonFieldProps {
  label?: string
  type?: 'default' | 'primary' | 'dashed' | 'text' | 'link'
  shape?: 'default' | 'circle' | 'round'
  danger?: boolean
  ghost?: boolean
  block?: boolean
  loading?: boolean
  size?: 'sm' | 'md' | 'lg'
  defaultValue?: unknown
}
