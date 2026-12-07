import { defineFieldLocale } from '@form-making/core'

export const rateLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '评分',
      props: {
        count: '星星数量',
        allowHalf: '允许半星',
        allowClear: '允许清除',
        readonly: '只读',
        defaultValue: '默认值',
      },
    },
    'en-US': {
      title: 'Rate',
      props: {
        count: 'Star count',
        allowHalf: 'Allow half',
        allowClear: 'Allow clear',
        readonly: 'Read only',
        defaultValue: 'Default value',
      },
    },
  },
})
