import { createLucideIcon } from 'lucide-vue-next'

export const AddRowIcon = createLucideIcon('AddRow', [
  [
    'path',
    {
      d: 'M5 2H22V14H5Z M5 8H22 M2 17H13V23H2Z M15 20H22 M19 17L22 20L19 23',
      'stroke-width': '1.7',
    },
  ],
])

export const AddColumnIcon = createLucideIcon('AddColumn', [
  [
    'path',
    {
      d: 'M2 5H14V22H2Z M8 5V22 M17 2H23V13H17Z M20 15V22 M17 19L20 22L23 19',
      'stroke-width': '1.7',
    },
  ],
])
