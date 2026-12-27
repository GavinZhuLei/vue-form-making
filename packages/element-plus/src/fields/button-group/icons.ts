import { createLucideIcon } from 'lucide-vue-next'

// 与单个按钮共用外框比例，分隔线两侧的短线表示按钮文字。
export const ButtonGroupIcon = createLucideIcon('ButtonGroup', [
  ['rect', { x: '2', y: '5', width: '20', height: '14', rx: '2.5' }],
  ['path', { d: 'M12 5v14M5.5 12h3M15.5 12h3' }],
])
