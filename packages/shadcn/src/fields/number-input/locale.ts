import { defineFieldLocale } from '@form-making/core'

export const numberInputLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '数字输入',
      placeholder: '请输入数字',
      props: {
        placeholder: '占位提示',
        min: '最小值',
        max: '最大值',
        step: '步长',
        integer: '仅允许整数',
        controls: '显示增减按钮',
        clearable: '允许清空',
        readonly: '只读',
        inlineStart: '前缀文字',
        inlineEnd: '后缀文字',
      },
    },
    'en-US': {
      title: 'Number Input',
      placeholder: 'Enter a number',
      props: {
        placeholder: 'Placeholder',
        min: 'Minimum',
        max: 'Maximum',
        step: 'Step',
        integer: 'Integers only',
        controls: 'Show step controls',
        clearable: 'Clearable',
        readonly: 'Read only',
        inlineStart: 'Prefix text',
        inlineEnd: 'Suffix text',
      },
    },
  },
})
