import { defineFieldLocale } from '@form-making/core'

export const selectLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '下拉选择',
      placeholder: '请选择',
      props: {
        placeholder: '占位提示',
        mode: '选择模式',
        clearable: '允许清空',
        maxCount: '选择上限',
        maxTagCount: '标签上限',
        tokenSeparators: '标签分隔符',
      },
      modes: {
        single: '单选',
        multiple: '多选',
        tags: '可创建标签',
      },
    },
    'en-US': {
      title: 'Select',
      placeholder: 'Select an option',
      props: {
        placeholder: 'Placeholder',
        mode: 'Selection mode',
        clearable: 'Clearable',
        maxCount: 'Selection limit',
        maxTagCount: 'Tag limit',
        tokenSeparators: 'Tag separators',
      },
      modes: {
        single: 'Single',
        multiple: 'Multiple',
        tags: 'Tags',
      },
    },
  },
})
