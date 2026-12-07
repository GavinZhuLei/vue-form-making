import { defineFieldLocale } from '@form-making/core'

export const rateLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '评分',
      option: '选项 {index}',
      props: {
        max: '最大值',
        allowHalf: '允许半星',
        clearable: '允许清空',
        tooltips: '评分提示',
        readonly: '只读',
        size: '尺寸',
      },
    },
    'en-US': {
      title: 'Rate',
      option: 'Option {index}',
      props: {
        max: 'Maximum',
        allowHalf: 'Allow half',
        clearable: 'Allow clear',
        tooltips: 'Rating tooltips',
        readonly: 'Read only',
        size: 'Size',
      },
    },
  },
})
