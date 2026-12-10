import type { TabsProps } from '@form-making/ui'

export interface TabsFieldProps {
  defaultActiveValue?: string
  orientation?: TabsProps['orientation']
  variant?: TabsProps['variant']
}

export interface TabPaneProps {
  value: string
  label: string
}
