import { defineFieldLocale } from '@form-making/core'

export const sliderLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '滑块',
      placeholder: '请输入',
      startPlaceholder: '开始日期',
      endPlaceholder: '结束日期',
      props: {
        min: '最小值',
        max: '最大值',
        step: '步长',
        showInput: '显示输入框',
        showStops: '显示间断点',
        showTooltip: '显示数值提示',
      },
      values: {},
    },
    'en-US': {
      title: 'Slider',
      placeholder: 'Enter a value',
      startPlaceholder: 'Start date',
      endPlaceholder: 'End date',
      props: {
        min: 'Minimum',
        max: 'Maximum',
        step: 'Step',
        showInput: 'Show input',
        showStops: 'Show stops',
        showTooltip: 'Show tooltip',
      },
      values: {},
    },
  },
})
