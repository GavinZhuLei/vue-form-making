import type { FieldNode } from '@form-making/core'

export function itemProps(node: FieldNode) {
  return {
    value: typeof node.props?.value === 'string' ? node.props.value : '',
    label: typeof node.props?.label === 'string' ? node.props.label : '',
  }
}

export function itemTemplate(value: string, label: string) {
  return { type: 'accordion-item', bind: false, props: { value, label }, children: [] }
}

export function expandedValues(field: FieldNode, value: unknown): string[] {
  const values = Array.isArray(value) ? value : []
  const result = (field.children ?? [])
    .map(itemProps)
    .map((item) => item.value)
    .filter((value) => values.includes(value))
  const normalized = field.props?.type === 'single' ? result.slice(0, 1) : result

  return Array.isArray(value) &&
    value.length === normalized.length &&
    value.every((item, index) => item === normalized[index])
    ? value
    : normalized
}

export function countFields(nodes: readonly FieldNode[]): number {
  return nodes.reduce(
    (count, node) =>
      count +
      (node.type === 'accordion-item' ? 0 : 1) +
      countFields(node.children ?? node.items ?? []),
    0,
  )
}
