import type { FieldSize } from '../../utils/size'

export interface CardFieldProps {
  title?: string
  description?: string
  /** 标题、正文与底栏共用的内边距，单位为 px。 */
  padding?: number
  headerActionsCollapse?: boolean
  footerActionsLayout?: 'vertical' | 'horizontal' | 'left' | 'center' | 'right'
  size?: FieldSize
  footer?: string
  shadow?: 'always' | 'hover' | 'never'
}
