import type { FieldNode } from '@form-making/core'
import type { TabPaneProps } from './types'

export function paneProps(pane: FieldNode): TabPaneProps {
  const { value, label } = pane.props ?? {}

  return {
    value: typeof value === 'string' ? value : '',
    label: typeof label === 'string' ? label : '',
  }
}

export function paneTemplate(value: string, label: string) {
  return { type: 'tab-pane', bind: false, props: { value, label }, children: [] }
}

export function countPaneFields(nodes: readonly FieldNode[]): number {
  return nodes.reduce(
    (count, node) =>
      count +
      (node.type === 'tab-pane' ? 0 : 1) +
      countPaneFields(node.children ?? node.items ?? []),
    0,
  )
}

export function validateTabs(node: FieldNode): string[] {
  if (!node.children?.length || node.items !== undefined) return ['标签页布局必须至少有一个页签']
  if (node.name?.trim() && node.bind !== false) return ['标签页布局不能绑定数据']

  const values = node.children.map((pane) => paneProps(pane).value)
  if (new Set(values).size !== values.length) return ['同一标签页布局内的页签标识必须唯一']

  return []
}

export function validatePane(node: FieldNode): string[] {
  if (node.children === undefined || node.items !== undefined) return ['页签必须使用 children']
  if (node.name?.trim() && node.bind !== false) return ['页签不能绑定数据']

  const { value, label } = paneProps(node)
  if (!value.trim() || !label.trim()) return ['页签标识和标题不能为空']

  return []
}
