import { defineFieldLocale } from '@form-making/core'

export const inputLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '输入框',
      option: '选项 {index}',
      props: {
        placeholder: '占位提示',
        type: '类型',
        clearable: '允许清空',
        maxLength: '最大长度',
        showCount: '显示字数',
        prefix: '前缀文字',
        suffix: '后缀文字',
        addonBefore: '前置标签',
        addonAfter: '后置标签',
        bordered: '显示边框',
        readonly: '只读',
        size: '尺寸',
      },
    },
    'en-US': {
      title: 'Input',
      option: 'Option {index}',
      props: {
        placeholder: 'Placeholder',
        type: 'Type',
        clearable: 'Allow clear',
        maxLength: 'Maximum length',
        showCount: 'Show count',
        prefix: 'Prefix',
        suffix: 'Suffix',
        addonBefore: 'Before addon',
        addonAfter: 'After addon',
        bordered: 'Bordered',
        readonly: 'Read only',
        size: 'Size',
      },
    },
  },
})
