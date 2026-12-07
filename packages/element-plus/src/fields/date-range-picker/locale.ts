import { defineFieldLocale } from '@form-making/core'

export const dateRangePickerLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '日期范围',
      placeholder: '请选择',
      startPlaceholder: '开始日期',
      endPlaceholder: '结束日期',
      props: {
        type: '日期类型',
        startPlaceholder: '开始占位提示',
        endPlaceholder: '结束占位提示',
        unlinkPanels: '面板独立切换',
        format: '显示格式',
        valueFormat: '值格式',
        clearable: '允许清空',
        readonly: '只读',
      },
      values: {
        type: {
          '0': '日期范围',
          '1': '日期时间范围',
          '2': '月份范围',
        },
      },
    },
    'en-US': {
      title: 'Date range picker',
      placeholder: 'Select a value',
      startPlaceholder: 'Start date',
      endPlaceholder: 'End date',
      props: {
        type: 'Picker type',
        startPlaceholder: 'Start placeholder',
        endPlaceholder: 'End placeholder',
        unlinkPanels: 'Unlink panels',
        format: 'Display format',
        valueFormat: 'Value format',
        clearable: 'Clearable',
        readonly: 'Read only',
      },
      values: {
        type: {
          '0': 'Date range',
          '1': 'Date and time range',
          '2': 'Month range',
        },
      },
    },
  },
})
