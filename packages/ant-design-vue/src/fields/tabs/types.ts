export interface TabsFieldProps {
  size?: 'sm' | 'md' | 'lg'
  defaultActiveValue?: string
  tabPosition?: 'top' | 'bottom' | 'left' | 'right'
  type?: 'line' | 'card'
}

export interface TabPaneProps {
  value: string
  label: string
}
