import { createLucideIcon } from 'lucide-vue-next'

// 顶部并排页签与下方内容区，当前页签和内容区连通。
export const TabsLayoutIcon = createLucideIcon('TabsLayout', [
  ['rect', { x: '3', y: '3', width: '18', height: '18', rx: '2' }],
  ['path', { d: 'M9 3v5h12M15 3v5M7 13h10M7 17h6' }],
])
