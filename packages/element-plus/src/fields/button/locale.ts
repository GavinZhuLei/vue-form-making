import { defineFieldLocale } from '@form-making/core'

export const buttonLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '按钮',
      props: {
        label: '按钮文字',
        type: '按钮类型',
        plain: '朴素',
        round: '圆角',
        circle: '圆形',
        text: '文字按钮',
        link: '链接按钮',
      },
      type: {
        default: '默认',
        primary: '主要',
        success: '成功',
        info: '信息',
        warning: '警告',
        danger: '危险',
      },
    },
    'en-US': {
      title: 'Button',
      props: {
        label: 'Button text',
        type: 'Button type',
        plain: 'Plain',
        round: 'Round',
        circle: 'Circle',
        text: 'Text button',
        link: 'Link button',
      },
      type: {
        default: 'Default',
        primary: 'Primary',
        success: 'Success',
        info: 'Info',
        warning: 'Warning',
        danger: 'Danger',
      },
    },
  },
})
