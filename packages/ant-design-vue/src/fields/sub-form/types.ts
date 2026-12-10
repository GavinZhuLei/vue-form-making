import type { FormSize } from '@form-making/ui'

export interface SubFormProps {
  defaultValue?: Record<string, unknown>[]
  modelValue?: Record<string, unknown>[]
  addText?: string
  allowAdd?: boolean
  allowDelete?: boolean
  allowCopy?: boolean
  allowSort?: boolean
  disabled?: boolean
  size?: FormSize
}

export interface InlineSubFormProps extends SubFormProps {
  /** 正文单元格统一垂直对齐，默认顶部对齐。 */
  verticalAlign?: 'top' | 'center' | 'bottom'
  /** 是否展示表格列之间的竖向分隔线。 */
  verticalBorder?: boolean
  /** 是否展示记录勾选栏，并启用批量复制、删除。 */
  showSelection?: boolean
}

export type CardSubFormProps = SubFormProps
