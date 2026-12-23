export interface AccordionFieldProps {
  type?: 'single' | 'multiple'
  defaultExpandedValues?: string[]
}

export interface AccordionItemProps {
  value: string
  label: string
}
