import { defineFieldLocale } from '@form-making/core'

export const textareaLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '多行输入',
      placeholder: '请输入',
      startPlaceholder: '开始日期',
      endPlaceholder: '结束日期',
      props: {
        placeholder: '占位提示',
        rows: '行数',
        autosize: '自适应高度',
        minLength: '最小输入长度',
        maxLength: '最大输入长度',
        showWordLimit: '显示字数限制',
        readonly: '只读',
      },
      values: {},
    },
    'en-US': {
      title: 'Textarea',
      placeholder: 'Enter a value',
      startPlaceholder: 'Start date',
      endPlaceholder: 'End date',
      props: {
        placeholder: 'Placeholder',
        rows: 'Rows',
        autosize: 'Autosize',
        minLength: 'Minimum length',
        maxLength: 'Maximum length',
        showWordLimit: 'Show word limit',
        readonly: 'Read only',
      },
      values: {},
    },
  },
})
