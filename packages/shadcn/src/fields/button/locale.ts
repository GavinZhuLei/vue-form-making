import { defineFieldLocale } from '@form-making/core'

export const buttonLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '按钮',
      props: {
        label: '按钮文字',
        icon: '按钮图标',
        variant: '按钮样式',
        shape: '按钮形状',
      },
      variant: {
        default: '主要按钮',
        secondary: '次要按钮',
        outline: '描边按钮',
        ghost: '幽灵按钮',
        destructive: '危险按钮',
        link: '链接按钮',
      },
      shape: { default: '默认', circle: '圆形', round: '全圆角' },
    },
    'en-US': {
      title: 'Button',
      props: {
        label: 'Button text',
        icon: 'Button icon',
        variant: 'Button style',
        shape: 'Button shape',
      },
      variant: {
        default: 'Primary',
        secondary: 'Secondary',
        outline: 'Outline',
        ghost: 'Ghost',
        destructive: 'Destructive',
        link: 'Link',
      },
      shape: { default: 'Default', circle: 'Circle', round: 'Rounded' },
    },
  },
})
