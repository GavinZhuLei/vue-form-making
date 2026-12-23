import { createLucideIcon } from 'lucide-vue-next'

// 上方展开面板展示内容，下方收起项保留标题和方向箭头。
export const AccordionLayoutIcon = createLucideIcon('AccordionLayout', [
  ['rect', { x: '3', y: '3', width: '18', height: '18', rx: '2' }],
  ['path', { d: 'M3 8h18M3 15h18M6 5.5h5M6 11.5h7M6 18h5' }],
  ['path', { d: 'm16 5 1.5 1.5L19 5m-2.5 11.5L18 18l-1.5 1.5' }],
])
