import { defineFieldLocale } from '@form-making/core'

export const radioGroupLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '单选组',
      option: '选项 {index}',
      props: { variant: '显示方式' },
      variant: { default: '普通', button: '按钮', segmented: '分段' },
    },
    'en-US': {
      title: 'Radio group',
      option: 'Option {index}',
      props: { variant: 'Appearance' },
      variant: { default: 'Default', button: 'Button', segmented: 'Segmented' },
    },
  },
})
