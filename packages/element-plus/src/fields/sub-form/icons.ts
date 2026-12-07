import { createLucideIcon } from 'lucide-vue-next'

// 两张独立卡片表达可重复填写的表单记录。
export const CardSubFormIcon = createLucideIcon('CardSubForm', [
  ['rect', { x: '3', y: '3', width: '18', height: '7', rx: '1.5' }],
  ['rect', { x: '3', y: '14', width: '18', height: '7', rx: '1.5' }],
  ['path', { d: 'M7 6.5h7M7 17.5h7' }],
])

// 表格与前景编辑表单组合，区分普通弹窗与子表记录编辑。
