import { defineFieldLocale } from '@form-making/core'

export const radioGroupLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '单选组',
      option: '选项 {index}',
      placeholder: '请选择',
      startPlaceholder: '开始日期',
      endPlaceholder: '结束日期',
      props: {
        options: '选项',
        button: '按钮形式',
        border: '显示边框',
      },
      values: {},
    },
    'en-US': {
      title: 'Radio group',
      option: 'Option {index}',
      placeholder: 'Select a value',
      startPlaceholder: 'Start date',
      endPlaceholder: 'End date',
      props: {
        options: 'Options',
        button: 'Button style',
        border: 'Border',
      },
      values: {},
    },
  },
})
