import { defineFieldLocale } from '@form-making/core'

export const rateLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '评分',
      placeholder: '请输入',
      startPlaceholder: '开始日期',
      endPlaceholder: '结束日期',
      props: {
        max: '总分',
        allowHalf: '允许半星',
        clearable: '允许清空',
        showScore: '显示分数',
        showText: '显示文字',
      },
      values: {},
    },
    'en-US': {
      title: 'Rate',
      placeholder: 'Enter a value',
      startPlaceholder: 'Start date',
      endPlaceholder: 'End date',
      props: {
        max: 'Maximum',
        allowHalf: 'Allow half',
        clearable: 'Clearable',
        showScore: 'Show score',
        showText: 'Show text',
      },
      values: {},
    },
  },
})
