import { defineFieldLocale } from '@form-making/core'

export const timePickerLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '时间选择',
      placeholder: '请选择',
      startPlaceholder: '开始日期',
      endPlaceholder: '结束日期',
      props: {
        placeholder: '占位提示',
        format: '显示格式',
        valueFormat: '值格式',
        clearable: '允许清空',
        readonly: '只读',
      },
      values: {},
    },
    'en-US': {
      title: 'Time picker',
      placeholder: 'Select a value',
      startPlaceholder: 'Start date',
      endPlaceholder: 'End date',
      props: {
        placeholder: 'Placeholder',
        format: 'Display format',
        valueFormat: 'Value format',
        clearable: 'Clearable',
        readonly: 'Read only',
      },
      values: {},
    },
  },
})
