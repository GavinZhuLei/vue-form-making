import { defineFieldLocale } from '@form-making/core'

export const inputLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '文本输入',
      placeholder: '请输入',
      type: { text: '单行文本', password: '密码', textarea: '多行文本' },
      props: {
        type: '输入类型',
        placeholder: '占位提示',
        clearable: '允许清空',
        readonly: '只读',
        maxLength: '最大输入长度',
        minLength: '最小输入长度',
        showWordLimit: '显示字数限制',
        showPassword: '允许显示密码',
        autofocus: '自动聚焦',
        inlineStart: '前缀文字',
        inlineEnd: '后缀文字',
        rows: '行数',
      },
    },
    'en-US': {
      title: 'Input',
      placeholder: 'Enter a value',
      type: { text: 'Single line', password: 'Password', textarea: 'Multiple lines' },
      props: {
        type: 'Input type',
        placeholder: 'Placeholder',
        clearable: 'Clearable',
        readonly: 'Read only',
        maxLength: 'Maximum input length',
        minLength: 'Minimum input length',
        showWordLimit: 'Show word limit',
        showPassword: 'Allow showing password',
        autofocus: 'Autofocus',
        inlineStart: 'Prefix text',
        inlineEnd: 'Suffix text',
        rows: 'Rows',
      },
    },
  },
})
