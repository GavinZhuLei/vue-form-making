import { defineFieldLocale } from '@form-making/core'

export const switchLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '开关',
      placeholder: '请输入',
      startPlaceholder: '开始日期',
      endPlaceholder: '结束日期',
      props: {
        activeText: '开启文案',
        inactiveText: '关闭文案',
        inlinePrompt: '内嵌文案',
      },
      values: {},
    },
    'en-US': {
      title: 'Switch',
      placeholder: 'Enter a value',
      startPlaceholder: 'Start date',
      endPlaceholder: 'End date',
      props: {
        activeText: 'Active text',
        inactiveText: 'Inactive text',
        inlinePrompt: 'Inline prompt',
      },
      values: {},
    },
  },
})
