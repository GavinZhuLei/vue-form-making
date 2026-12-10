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

/** 两个呈现面共用操作栏宽度，完整容纳图标按钮与原生单元格留白。 */
export function inlineActionsWidth(
  props: import('./types').SubFormProps & { allowEdit?: boolean },
) {
  const count =
    Number(props.allowEdit ?? false) +
    Number(props.allowCopy) +
    Number(props.allowDelete) +
    (props.allowSort ? 2 : 0)
  const buttonWidth = { xs: 24, sm: 28, md: 32, lg: 36 }[props.size ?? 'md']

  return 24 + count * buttonWidth + Math.max(count - 1, 0) * 4
}
