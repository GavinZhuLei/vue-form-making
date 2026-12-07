import { defineFieldLocale } from '@form-making/core'

export const sliderLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '滑块',
      props: {
        min: '最小值',
        max: '最大值',
        step: '步长',
        defaultValue: '默认值',
      },
    },
    'en-US': {
      title: 'Slider',
      props: {
        min: 'Minimum',
        max: 'Maximum',
        step: 'Step',
        defaultValue: 'Default value',
      },
    },
  },
})
