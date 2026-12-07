import { defineFieldLocale } from '@form-making/core'

export const selectLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '下拉选择',
      placeholder: '请选择',
      startPlaceholder: '开始日期',
      endPlaceholder: '结束日期',
      props: {
        options: '选项',
        placeholder: '占位提示',
        clearable: '允许清空',
        filterable: '可搜索',
        multiple: '多选',
        maxCount: '最多选择数量',
        collapseTags: '折叠标签',
        maxTagCount: '显示标签数量',
      },
      values: {},
    },
    'en-US': {
      title: 'Select',
      placeholder: 'Select a value',
      startPlaceholder: 'Start date',
      endPlaceholder: 'End date',
      props: {
        options: 'Options',
        placeholder: 'Placeholder',
        clearable: 'Clearable',
        filterable: 'Filterable',
        multiple: 'Multiple',
        maxCount: 'Selection limit',
        collapseTags: 'Collapse tags',
        maxTagCount: 'Visible tag count',
      },
      values: {},
    },
  },
})
