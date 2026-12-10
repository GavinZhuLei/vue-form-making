import type { TableCellProps } from './types'

/** 以行边界扫描、列区间计数检查重叠，不按所有单元格两两比较。 */
export function validateTableGeometry(
  rows: number,
  columns: number,
  cells: readonly TableCellProps[],
): string[] {
  const events: { row: number; left: number; right: number; delta: number }[] = []
  let area = 0

  for (const cell of cells) {
    if (cell.row + cell.rowSpan > rows || cell.column + cell.colSpan > columns)
      return ['单元格超出表格范围']

    area += cell.rowSpan * cell.colSpan
    events.push(
      { row: cell.row, left: cell.column, right: cell.column + cell.colSpan - 1, delta: 1 },
      {
        row: cell.row + cell.rowSpan,
        left: cell.column,
        right: cell.column + cell.colSpan - 1,
        delta: -1,
      },
    )
  }

  // 同一行先移除结束的格，再加入新格，正常相邻边界不会误报。
  events.sort((a, b) => a.row - b.row || a.delta - b.delta)
  const maximum = new Int32Array(columns * 4 + 4)
  const lazy = new Int32Array(columns * 4 + 4)

  function add(
    index: number,
    left: number,
    right: number,
    from: number,
    to: number,
    delta: number,
  ) {
    if (from <= left && right <= to) {
      maximum[index] = maximum[index]! + delta
      lazy[index] = lazy[index]! + delta

      return
    }

    const middle = Math.floor((left + right) / 2)
    if (from <= middle) add(index * 2, left, middle, from, to, delta)
    if (to > middle) add(index * 2 + 1, middle + 1, right, from, to, delta)
    maximum[index] = lazy[index]! + Math.max(maximum[index * 2]!, maximum[index * 2 + 1]!)
  }

  for (const event of events) {
    add(1, 0, columns - 1, event.left, event.right, event.delta)
    if (maximum[1]! > 1) return ['表格单元格重叠']
  }

  return area === rows * columns ? [] : ['表格存在未覆盖的位置']
}
