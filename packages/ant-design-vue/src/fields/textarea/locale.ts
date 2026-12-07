import { defineFieldLocale } from '@form-making/core'

export const textareaLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '文本域',
      option: '选项 {index}',
      props: {
        placeholder: '占位提示',
        clearable: '允许清空',
        maxLength: '最大长度',
        rows: '行数',
        autoSize: '自动调整高度',
        minRows: '最少行数',
        maxRows: '最多行数',
        showCount: '显示字数',
        bordered: '显示边框',
        readonly: '只读',
        size: '尺寸',
      },
    },
    'en-US': {
      title: 'Textarea',
      option: 'Option {index}',
      props: {
        placeholder: 'Placeholder',
        clearable: 'Allow clear',
        maxLength: 'Maximum length',
        rows: 'Rows',
        autoSize: 'Auto size',
        minRows: 'Minimum rows',
        maxRows: 'Maximum rows',
        showCount: 'Show count',
        bordered: 'Bordered',
        readonly: 'Read only',
        size: 'Size',
      },
    },
  },
})
