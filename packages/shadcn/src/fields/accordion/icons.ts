import { createLucideIcon } from 'lucide-vue-next'

// 标题栏右侧的向上箭头表示面板已展开。
export const AccordionLayoutIcon = createLucideIcon('AccordionLayout', [
  ['rect', { x: '2', y: '3', width: '20', height: '18', rx: '2.5' }],
  ['path', { d: 'M2 10h20m-7-2.5 2-2 2 2' }],
])
