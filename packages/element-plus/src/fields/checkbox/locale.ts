import { defineFieldLocale } from '@form-making/core'

export const checkboxLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '复选框',
      placeholder: '请输入',
      startPlaceholder: '开始日期',
      endPlaceholder: '结束日期',
      props: {
        label: '勾选文案',
        border: '显示边框',
      },
      values: {},
    },
    'en-US': {
      title: 'Checkbox',
      placeholder: 'Enter a value',
      startPlaceholder: 'Start date',
      endPlaceholder: 'End date',
      props: {
        label: 'Label',
        border: 'Border',
      },
      values: {},
    },
  },
})
