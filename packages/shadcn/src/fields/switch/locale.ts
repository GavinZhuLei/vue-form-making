import { defineFieldLocale } from '@form-making/core'

export const switchLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '开关',
      label: '启用',
      props: {
        label: '开关文字',
      },
    },
    'en-US': {
      title: 'Switch',
      label: 'Enable',
      props: {
        label: 'Switch label',
      },
    },
  },
})
