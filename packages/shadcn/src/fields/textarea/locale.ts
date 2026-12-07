import { defineFieldLocale } from '@form-making/core'

export const textareaLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '多行文本',
      placeholder: '请输入',
      props: {
        placeholder: '占位提示',
        rows: '可见行数',
        autosize: '自适应高度',
        readonly: '只读',
        maxLength: '最大输入长度',
        showCount: '显示字数',
        clearable: '允许清空',
        blockStart: '顶部说明',
        blockEnd: '底部说明',
      },
    },
    'en-US': {
      title: 'Textarea',
      placeholder: 'Enter a value',
      props: {
        placeholder: 'Placeholder',
        rows: 'Visible rows',
        autosize: 'Auto resize',
        readonly: 'Read only',
        maxLength: 'Maximum input length',
        showCount: 'Show character count',
        clearable: 'Clearable',
        blockStart: 'Top hint',
        blockEnd: 'Bottom hint',
      },
    },
  },
})
