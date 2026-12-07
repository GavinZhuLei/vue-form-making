import { defineFieldLocale } from '@form-making/core'

export const switchLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '开关',
      option: '选项 {index}',
      props: {
        checkedChildren: '开启文字',
        unCheckedChildren: '关闭文字',
        loading: '加载中',
        readonly: '只读',
        size: '尺寸',
      },
    },
    'en-US': {
      title: 'Switch',
      option: 'Option {index}',
      props: {
        checkedChildren: 'Checked text',
        unCheckedChildren: 'Unchecked text',
        loading: 'Loading',
        readonly: 'Read only',
        size: 'Size',
      },
    },
  },
})
