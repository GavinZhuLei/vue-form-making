import { createLucideIcon } from 'lucide-vue-next'

// 用路径绘制 BTN，避免小尺寸下受系统字体影响。
export const ButtonIcon = createLucideIcon('Button', [
  ['rect', { x: '2', y: '5', width: '20', height: '14', rx: '2.5' }],
  [
    'path',
    {
      d: 'M5.2 9v6H7a1.5 1.5 0 0 0 0-3H5.2 7a1.5 1.5 0 0 0 0-3ZM10.4 9h3.2M12 9v6M15.5 15V9l3.3 6V9',
      'stroke-width': '1.45',
    },
  ],
])
