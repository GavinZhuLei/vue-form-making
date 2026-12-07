import { defineFieldLocale } from '@form-making/core'

export const inputLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '单行文本',
      placeholder: '请输入',
      props: {
        placeholder: '占位提示',
        password: '密码输入',
        clearable: '允许清空',
        showCount: '显示字数',
        maxLength: '最大输入长度',
        readonly: '只读',
        inlineStart: '前缀文字',
        inlineEnd: '后缀文字',
      },
    },
    'en-US': {
      title: 'Input',
      placeholder: 'Enter a value',
      props: {
        placeholder: 'Placeholder',
        password: 'Password input',
        clearable: 'Clearable',
        showCount: 'Show character count',
        maxLength: 'Maximum input length',
        readonly: 'Read only',
        inlineStart: 'Prefix text',
        inlineEnd: 'Suffix text',
      },
    },
  },
})
