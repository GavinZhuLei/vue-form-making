import { defineFieldLocale } from '@form-making/core'

export const checkboxLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '复选框',
      option: '选项 {index}',
      props: {
        label: '文字',
        indeterminate: '半选状态',
        readonly: '只读',
        size: '尺寸',
      },
    },
    'en-US': {
      title: 'Checkbox',
      option: 'Option {index}',
      props: {
        label: 'Label',
        indeterminate: 'Indeterminate',
        readonly: 'Read only',
        size: 'Size',
      },
    },
  },
})
