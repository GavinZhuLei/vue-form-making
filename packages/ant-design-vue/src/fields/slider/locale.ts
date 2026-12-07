import { defineFieldLocale } from '@form-making/core'

export const sliderLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '滑块',
      option: '选项 {index}',
      props: {
        min: '最小值',
        max: '最大值',
        step: '步长',
        reverse: '反向滑动',
        dots: '显示刻度点',
        tooltipOpen: '显示提示',
        tooltipPlacement: '提示位置',
        readonly: '只读',
        size: '尺寸',
      },
    },
    'en-US': {
      title: 'Slider',
      option: 'Option {index}',
      props: {
        min: 'Minimum',
        max: 'Maximum',
        step: 'Step',
        reverse: 'Reverse',
        dots: 'Dots',
        tooltipOpen: 'Show tooltip',
        tooltipPlacement: 'Tooltip placement',
        readonly: 'Read only',
        size: 'Size',
      },
    },
  },
})
