import { defineFieldLocale } from '@form-making/core'

export const checkboxGroupLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '多选组',
      option: '选项 {index}',
    },
    'en-US': {
      title: 'Checkbox group',
      option: 'Option {index}',
    },
  },
})
