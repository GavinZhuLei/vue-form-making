import { defineFieldLocale } from '@form-making/core'

export const dividerLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      name: '分割线',
      orientation: '方向',
      horizontal: '横向',
      vertical: '竖向',
      title: '文字',
      titleAlign: '文字位置',
      left: '左',
      center: '居中',
      right: '右',
    },
    'en-US': {
      name: 'Divider',
      orientation: 'Orientation',
      horizontal: 'Horizontal',
      vertical: 'Vertical',
      title: 'Text',
      titleAlign: 'Text position',
      left: 'Left',
      center: 'Center',
      right: 'Right',
    },
  },
})
