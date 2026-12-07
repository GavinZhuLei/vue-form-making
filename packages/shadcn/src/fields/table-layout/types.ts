export interface TableLayoutProps {
  /** 行数；列数由列宽数组长度决定。 */
  rowCount: number
  columnWidths: number[]
  /** 整表单元格的默认边框宽度（px），未配置时为 1，0 表示隐藏。 */
  borderWidth?: number
  /** 整表单元格的默认边框颜色，空值跟随主题。 */
  borderColor?: string
}

export interface TableCellProps {
  row: number
  column: number
  rowSpan: number
  colSpan: number
  header?: boolean
  direction?: 'row' | 'column'
  wrap?: boolean
  gap?: number
  horizontalAlign?: 'start' | 'center' | 'end' | 'stretch'
  verticalAlign?: 'top' | 'middle' | 'bottom'
}

export interface TableSelection {
  top: number
  left: number
  bottom: number
  right: number
}

export type TableCommand =
  | 'row-before'
  | 'row-after'
  | 'row-delete'
  | 'column-before'
  | 'column-after'
  | 'column-delete'
  | 'merge'
  | 'split'
