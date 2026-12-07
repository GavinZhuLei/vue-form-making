import { defineFieldLocale } from '@form-making/core'

export const dateRangePickerLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '日期范围选择',
      startPlaceholder: '开始日期',
      endPlaceholder: '结束日期',
      props: {
        startPlaceholder: '开始占位提示',
        endPlaceholder: '结束占位提示',
        defaultValue: '默认值',
      },
    },
    'en-US': {
      title: 'Date Range Picker',
      startPlaceholder: 'Start date',
      endPlaceholder: 'End date',
      props: {
        startPlaceholder: 'Start placeholder',
        endPlaceholder: 'End placeholder',
        defaultValue: 'Default value',
      },
    },
  },
})
