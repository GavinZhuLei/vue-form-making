import { defineFieldLocale } from '@form-making/core'

export const alertLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '提示',
      option: '选项 {index}',
      props: {
        label: '文字',
        description: '描述',
        type: '类型',
        showIcon: '显示图标',
        banner: '横幅模式',
        closable: '允许关闭',
        closeText: '关闭文字',
        size: '尺寸',
      },
    },
    'en-US': {
      title: 'Alert',
      option: 'Option {index}',
      props: {
        label: 'Label',
        description: 'Description',
        type: 'Type',
        showIcon: 'Show icon',
        banner: 'Banner',
        closable: 'Closable',
        closeText: 'Close text',
        size: 'Size',
      },
    },
  },
})
