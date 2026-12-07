import { defineFieldLocale } from '@form-making/core'

export const radioGroupLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '单选组',
      option: '选项 {index}',
      props: {
        optionType: '选项样式',
        buttonStyle: '按钮样式',
        readonly: '只读',
        size: '尺寸',
      },
    },
    'en-US': {
      title: 'Radio group',
      option: 'Option {index}',
      props: {
        optionType: 'Option type',
        buttonStyle: 'Button style',
        readonly: 'Read only',
        size: 'Size',
      },
    },
  },
})
