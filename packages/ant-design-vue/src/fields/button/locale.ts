import { defineFieldLocale } from '@form-making/core'

export const buttonLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '按钮',
      option: '选项 {index}',
      props: {
        label: '文字',
        type: '类型',
        shape: '形状',
        danger: '危险按钮',
        ghost: '幽灵按钮',
        block: '撑满宽度',
        loading: '加载中',
        size: '尺寸',
      },
    },
    'en-US': {
      title: 'Button',
      option: 'Option {index}',
      props: {
        label: 'Label',
        type: 'Type',
        shape: 'Shape',
        danger: 'Danger',
        ghost: 'Ghost',
        block: 'Full width',
        loading: 'Loading',
        size: 'Size',
      },
    },
  },
})
