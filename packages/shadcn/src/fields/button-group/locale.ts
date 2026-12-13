import { defineFieldLocale } from '@form-making/core'

export const buttonGroupLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '按钮组',
      firstButton: '按钮1',
      secondButton: '按钮2',
      orientation: '排列方向',
      horizontal: '横向',
      vertical: '纵向',
    },
    'en-US': {
      title: 'Button group',
      firstButton: 'Button 1',
      secondButton: 'Button 2',
      orientation: 'Orientation',
      horizontal: 'Horizontal',
      vertical: 'Vertical',
    },
  },
})
