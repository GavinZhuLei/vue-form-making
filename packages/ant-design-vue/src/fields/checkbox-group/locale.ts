import { defineFieldLocale } from '@form-making/core'

export const checkboxGroupLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '多选组',
      option: '选项 {index}',
      props: {
        readonly: '只读',
        size: '尺寸',
      },
    },
    'en-US': {
      title: 'Checkbox group',
      option: 'Option {index}',
      props: {
        readonly: 'Read only',
        size: 'Size',
      },
    },
  },
})
