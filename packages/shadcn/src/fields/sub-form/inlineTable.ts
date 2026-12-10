import { resolveFieldStyles, type FieldNode } from '@form-making/core'
import { fieldRequiredCondition, staticFieldState } from '@form-making/core/internal/expression'

/** 列头只表达整列的静态必填，条件必填由宿主逐个单元格呈现。 */
export function inlineColumnRequired(node: FieldNode): boolean {
  return staticFieldState(fieldRequiredCondition(node))
}

/** 显式列宽保持固定，未指定的列平分可用空间。 */
export function inlineColumnWidth(node: FieldNode): string | number | undefined {
  return resolveFieldStyles(node.styles).width
}

/** 列头复用字段的左右内边距，上下内边距固定为零，保持与 footer 等高。 */
export function inlineColumnHeaderStyles(node: FieldNode) {
  const styles = resolveFieldStyles(node.styles)

  return {
    padding: styles.padding,
    ...(styles.paddingLeft !== undefined ? { paddingLeft: styles.paddingLeft } : {}),
    ...(styles.paddingRight !== undefined ? { paddingRight: styles.paddingRight } : {}),
    paddingTop: '0px',
    paddingBottom: '0px',
  }
}
