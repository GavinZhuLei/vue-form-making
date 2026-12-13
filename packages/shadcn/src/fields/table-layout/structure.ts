import { createFieldId, type FieldNode, type FieldNodeTemplate } from '@form-making/core'
import type { TableCellProps, TableCommand, TableLayoutProps, TableSelection } from './types'
import { validateTableGeometry } from './geometry'

export const MIN_COLUMN_WIDTH = 80

export function cellProps(cell: FieldNode): TableCellProps {
  return cell.props as unknown as TableCellProps
}

export function tableProps(table: FieldNode): TableLayoutProps {
  return table.props as unknown as TableLayoutProps
}

export function cellTemplate(
  row: number,
  column: number,
): Omit<FieldNodeTemplate, 'children' | 'items' | 'actionChildren'> & { children: FieldNode[] } {
  return {
    type: 'table-cell',
    bind: false,
    meta: {},
    events: {},
    validators: [],
    props: {
      row,
      column,
      rowSpan: 1,
      colSpan: 1,
      header: false,
      direction: 'column',
      wrap: false,
      gap: 12,
      horizontalAlign: 'stretch',
      verticalAlign: 'top',
    },
    styles: { padding: 5, borderRadius: 0 },
    children: [],
  }
}

function newCell(row: number, column: number): FieldNode {
  return { ...cellTemplate(row, column), id: createFieldId() }
}

export function countFields(nodes: readonly FieldNode[]): number {
  return nodes.reduce(
    (count, node) =>
      count + (node.type === 'table-cell' ? 0 : 1) + countFields(node.children ?? node.items ?? []),
    0,
  )
}

export function tableFieldCount(table: FieldNode): number {
  return (table.children ?? []).reduce((count, cell) => count + countFields(cell.children ?? []), 0)
}

export function validateTableCell(node: FieldNode): string[] {
  const p = node.props ?? {}
  const errors: string[] = []
  if (node.children === undefined || node.items !== undefined)
    errors.push('单元格必须使用 children')
  if (node.name?.trim() && node.bind !== false) errors.push('单元格不能绑定数据')
  for (const key of ['row', 'column', 'rowSpan', 'colSpan']) {
    if (!Number.isSafeInteger(p[key]) || Number(p[key]) < (key.endsWith('Span') ? 1 : 0))
      errors.push(`${key} 必须是合法整数`)
  }
  if (p.header !== undefined && typeof p.header !== 'boolean') errors.push('header 必须是布尔值')

  const options = {
    direction: ['row', 'column'],
    horizontalAlign: ['start', 'center', 'end', 'stretch'],
    verticalAlign: ['top', 'middle', 'bottom'],
  }

  for (const [key, values] of Object.entries(options)) {
    if (p[key] !== undefined && !values.includes(String(p[key]))) errors.push(`${key} 配置无效`)
  }
  if (p.wrap !== undefined && typeof p.wrap !== 'boolean') errors.push('wrap 必须是布尔值')
  if (p.gap !== undefined && (typeof p.gap !== 'number' || !Number.isFinite(p.gap) || p.gap < 0))
    errors.push('gap 必须为非负数')

  return errors
}

// 只缓存几何结果；每次仍检查最新属性。签名可识别原地修改与 JSON 重载。
// 限制条目数，避免历史结构长期占用内存；缓存不持有字段树引用。
const geometryCache = new Map<string, readonly string[]>()
const GEOMETRY_CACHE_CAPACITY = 16

/** 列宽、节点配置与几何检查分开，列宽拖动不重复计算未改变的覆盖关系。 */
export function validateTable(table: FieldNode): string[] {
  const p = table.props ?? {}
  if (
    p.borderWidth !== undefined &&
    (typeof p.borderWidth !== 'number' || !Number.isFinite(p.borderWidth) || p.borderWidth < 0)
  )
    return ['表格边框宽度必须为有限非负数']
  if (p.borderColor !== undefined && typeof p.borderColor !== 'string')
    return ['表格边框颜色必须为字符串']
  if (!Number.isSafeInteger(p.rowCount) || Number(p.rowCount) < 1) return ['表格行数必须为正整数']

  const widths = p.columnWidths
  if (
    !Array.isArray(widths) ||
    !widths.length ||
    widths.some((width) => typeof width !== 'number' || !Number.isFinite(width) || width <= 0) ||
    !Number.isFinite(widths.reduce((sum, width) => sum + width, 0))
  )
    return ['表格列宽必须为有限正数数组']
  if (table.children === undefined || table.items !== undefined) return ['表格必须使用 children']
  if (table.name?.trim() && table.bind !== false) return ['表格布局不能绑定数据']

  const cells = table.children
  if (cells.some((cell) => cell.type !== 'table-cell' || validateTableCell(cell).length))
    return ['表格包含非法单元格']

  const rectangles = cells.map(cellProps)
  const signature = JSON.stringify([
    p.rowCount,
    widths.length,
    ...rectangles.map(({ row, column, rowSpan, colSpan }) => [row, column, rowSpan, colSpan]),
  ])
  const cached = geometryCache.get(signature)
  const errors = cached ?? validateTableGeometry(Number(p.rowCount), widths.length, rectangles)

  geometryCache.delete(signature)
  geometryCache.set(signature, errors)
  if (geometryCache.size > GEOMETRY_CACHE_CAPACITY)
    geometryCache.delete(geometryCache.keys().next().value!)

  return [...errors]
}

export function selectionFor(cell: FieldNode): TableSelection {
  const p = cellProps(cell)

  return {
    top: p.row,
    left: p.column,
    bottom: p.row + p.rowSpan - 1,
    right: p.column + p.colSpan - 1,
  }
}

export function intersects(a: TableSelection, b: TableSelection): boolean {
  return a.top <= b.bottom && b.top <= a.bottom && a.left <= b.right && b.left <= a.right
}

export function expandSelection(table: FieldNode, start: TableSelection): TableSelection {
  const selection = { ...start }
  let changed = true

  while (changed) {
    changed = false
    for (const cell of table.children ?? []) {
      const bounds = selectionFor(cell)
      if (!intersects(selection, bounds)) continue

      const next = {
        top: Math.min(selection.top, bounds.top),
        left: Math.min(selection.left, bounds.left),
        bottom: Math.max(selection.bottom, bounds.bottom),
        right: Math.max(selection.right, bounds.right),
      }
      if (
        Object.keys(next).some(
          (key) => next[key as keyof TableSelection] !== selection[key as keyof TableSelection],
        )
      ) {
        Object.assign(selection, next)
        changed = true
      }
    }
  }

  return selection
}

export function selectedCells(table: FieldNode, selection: TableSelection): FieldNode[] {
  return (table.children ?? [])
    .filter((cell) => intersects(selection, selectionFor(cell)))
    .sort(
      (a, b) => cellProps(a).row - cellProps(b).row || cellProps(a).column - cellProps(b).column,
    )
}

function positioned(cell: FieldNode, patch: Partial<TableCellProps>): FieldNode {
  return { ...cell, props: { ...cell.props, ...patch } }
}

export function commandEnabled(
  table: FieldNode,
  selection: TableSelection,
  command: TableCommand,
): boolean {
  const cells = selectedCells(table, selection)
  if (!cells.length) return false

  const p = tableProps(table)
  if (command === 'merge') return cells.length > 1
  if (command === 'split')
    return (
      cells.length === 1 && (cellProps(cells[0]!).rowSpan > 1 || cellProps(cells[0]!).colSpan > 1)
    )
  if (command === 'row-delete') return selection.bottom - selection.top + 1 < p.rowCount
  if (command === 'column-delete')
    return selection.right - selection.left + 1 < p.columnWidths.length

  return true
}

/** 所有命令只创建新节点，不直接修改输入树及其中的字段。 */
export function executeTableCommand(
  table: FieldNode,
  selection: TableSelection,
  command: TableCommand,
): FieldNode {
  if (!commandEnabled(table, selection, command)) return table

  const original = table.children ?? []
  const selected = selectedCells(table, selection)
  const ids = new Set(selected.map((cell) => cell.id))
  const p = tableProps(table)
  let props = { ...table.props }
  let children: FieldNode[]
  if (command === 'merge') {
    const anchor = positioned(selected[0]!, {
      row: selection.top,
      column: selection.left,
      rowSpan: selection.bottom - selection.top + 1,
      colSpan: selection.right - selection.left + 1,
    })

    anchor.children = selected.flatMap((cell) => cell.children ?? [])
    children = [...original.filter((cell) => !ids.has(cell.id)), anchor]
  } else if (command === 'split') {
    const anchor = selected[0]!
    const a = cellProps(anchor)

    children = original.filter((cell) => cell.id !== anchor.id)
    for (let row = a.row; row < a.row + a.rowSpan; row++) {
      for (let column = a.column; column < a.column + a.colSpan; column++) {
        children.push(
          row === a.row && column === a.column
            ? positioned(anchor, { rowSpan: 1, colSpan: 1 })
            : {
                ...anchor,
                id: createFieldId(),
                props: { ...anchor.props, row, column, rowSpan: 1, colSpan: 1 },
                children: [],
              },
        )
      }
    }
  } else {
    const rowAxis = command.startsWith('row-')
    const position = rowAxis ? 'row' : 'column'
    const span = rowAxis ? 'rowSpan' : 'colSpan'
    const before = rowAxis ? selection.top : selection.left
    const after = rowAxis ? selection.bottom : selection.right
    if (command.endsWith('delete')) {
      const count = after - before + 1

      children = original.flatMap((cell) => {
        const c = cellProps(cell)
        const overlap = Math.max(
          0,
          Math.min(c[position] + c[span] - 1, after) - Math.max(c[position], before) + 1,
        )
        if (overlap === c[span]) return []

        return [
          positioned(cell, {
            [position]:
              c[position] > after
                ? c[position] - count
                : c[position] >= before
                  ? before
                  : c[position],
            [span]: c[span] - overlap,
          }),
        ]
      })
      if (rowAxis) props.rowCount = p.rowCount - count
      else props.columnWidths = p.columnWidths.filter((_, index) => index < before || index > after)
    } else {
      const at = command.endsWith('before') ? before : after + 1

      children = original.map((cell) => {
        const c = cellProps(cell)

        return c[position] >= at
          ? positioned(cell, { [position]: c[position] + 1 })
          : c[position] + c[span] > at
            ? positioned(cell, { [span]: c[span] + 1 })
            : cell
      })
      const orthogonalCount = rowAxis ? p.columnWidths.length : p.rowCount

      for (let offset = 0; offset < orthogonalCount; offset++) {
        const row = rowAxis ? at : offset
        const column = rowAxis ? offset : at
        if (
          !children.some((cell) => {
            const c = cellProps(cell)

            return (
              row >= c.row &&
              row < c.row + c.rowSpan &&
              column >= c.column &&
              column < c.column + c.colSpan
            )
          })
        )
          children.push(newCell(row, column))
      }
      if (rowAxis) props.rowCount = p.rowCount + 1
      else {
        const sum = p.columnWidths.reduce((a, b) => a + b, 0)
        const widths = p.columnWidths.map((width) => (width / sum) * p.columnWidths.length)

        widths.splice(at, 0, 1)
        props.columnWidths = widths
      }
    }
  }

  const widths = props.columnWidths as number[]
  const total = widths.reduce((a, b) => a + b, 0)

  props = { ...props, columnWidths: widths.map((width) => width / total) }
  children.sort(
    (a, b) => cellProps(a).row - cellProps(b).row || cellProps(a).column - cellProps(b).column,
  )
  const result = { ...table, props, children }
  const errors = validateTable(result)
  if (errors.length) throw new Error(errors.join('; '))

  return result
}

export function removedFieldCount(before: FieldNode, after: FieldNode): number {
  const ids = new Set((after.children ?? []).map((cell) => cell.id))

  return (before.children ?? [])
    .filter((cell) => !ids.has(cell.id))
    .reduce((count, cell) => count + countFields(cell.children ?? []), 0)
}

export function resizeColumns(
  widths: readonly number[],
  column: number,
  delta: number,
  tableWidth: number,
): number[] {
  const sum = widths.reduce((a, b) => a + b, 0)
  const result = widths.map((width) => width / sum)
  const left = result[column]!
  const right = result[column + 1]!
  const min = MIN_COLUMN_WIDTH / tableWidth
  const movement = Math.max(min - left, Math.min(right - min, delta / tableWidth))

  result[column] = left + movement
  result[column + 1] = right - movement

  return result
}
