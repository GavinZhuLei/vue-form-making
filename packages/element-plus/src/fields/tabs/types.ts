export interface TabsFieldProps {
  defaultActiveValue?: string
  tabPosition?: 'top' | 'bottom' | 'left' | 'right'
  type?: '' | 'card' | 'border-card'
}

export interface TabPaneProps {
  value: string
  label: string
}
