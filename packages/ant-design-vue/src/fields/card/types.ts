export interface CardFieldProps {
  title?: string
  description?: string
  /** 标题与正文共用的内边距，单位为 px。 */
  padding?: number
  headerActionsCollapse?: boolean
  footerActionsLayout?: 'vertical' | 'horizontal' | 'left' | 'center' | 'right'
  size?: 'sm' | 'md' | 'lg'
  footer?: string
  bordered?: boolean
  hoverable?: boolean
}
