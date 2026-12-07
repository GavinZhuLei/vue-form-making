import { defineFieldLocale } from '@form-making/core'

export const checkboxGroupLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '多选组',
      option: '选项 {index}',
      placeholder: '请选择',
      startPlaceholder: '开始日期',
      endPlaceholder: '结束日期',
      props: {
        options: '选项',
        button: '按钮形式',
        border: '显示边框',
        min: '最少选择数量',
        max: '最多选择数量',
      },
      values: {},
    },
    'en-US': {
      title: 'Checkbox group',
      option: 'Option {index}',
      placeholder: 'Select a value',
      startPlaceholder: 'Start date',
      endPlaceholder: 'End date',
      props: {
        options: 'Options',
        button: 'Button style',
        border: 'Border',
        min: 'Minimum selections',
        max: 'Maximum selections',
      },
      values: {},
    },
  },
})
