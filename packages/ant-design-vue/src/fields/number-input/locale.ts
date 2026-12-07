import { defineFieldLocale } from '@form-making/core'

export const numberInputLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '数字输入',
      option: '选项 {index}',
      props: {
        placeholder: '占位提示',
        min: '最小值',
        max: '最大值',
        step: '步长',
        precision: '精度',
        controls: '显示增减按钮',
        keyboard: '键盘控制',
        bordered: '显示边框',
        readonly: '只读',
        size: '尺寸',
      },
    },
    'en-US': {
      title: 'Number input',
      option: 'Option {index}',
      props: {
        placeholder: 'Placeholder',
        min: 'Minimum',
        max: 'Maximum',
        step: 'Step',
        precision: 'Precision',
        controls: 'Show controls',
        keyboard: 'Keyboard',
        bordered: 'Bordered',
        readonly: 'Read only',
        size: 'Size',
      },
    },
  },
})
