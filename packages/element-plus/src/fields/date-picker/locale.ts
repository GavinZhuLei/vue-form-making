import { defineFieldLocale } from '@form-making/core'

export const datePickerLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '日期选择',
      placeholder: '请选择',
      startPlaceholder: '开始日期',
      endPlaceholder: '结束日期',
      props: {
        type: '日期类型',
        placeholder: '占位提示',
        format: '显示格式',
        valueFormat: '值格式',
        clearable: '允许清空',
        readonly: '只读',
      },
      values: {
        type: {
          '0': '日期',
          '1': '日期时间',
          '2': '年',
          '3': '月',
          '4': '多个日期',
        },
      },
    },
    'en-US': {
      title: 'Date picker',
      placeholder: 'Select a value',
      startPlaceholder: 'Start date',
      endPlaceholder: 'End date',
      props: {
        type: 'Picker type',
        placeholder: 'Placeholder',
        format: 'Display format',
        valueFormat: 'Value format',
        clearable: 'Clearable',
        readonly: 'Read only',
      },
      values: {
        type: {
          '0': 'Date',
          '1': 'Date and time',
          '2': 'Year',
          '3': 'Month',
          '4': 'Multiple dates',
        },
      },
    },
  },
})
