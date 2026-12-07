import { defineFieldLocale } from '@form-making/core'

export const cascaderLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '级联选择',
      placeholder: '请选择',
      startPlaceholder: '开始日期',
      endPlaceholder: '结束日期',
      props: {
        options: '选项',
        placeholder: '占位提示',
        clearable: '允许清空',
        filterable: '可搜索',
        multiple: '多选',
        checkStrictly: '父级可选',
        collapseTags: '折叠标签',
        maxTagCount: '显示标签数量',
        emitPath: '返回完整路径',
        showAllLevels: '显示完整路径',
      },
      values: {},
    },
    'en-US': {
      title: 'Cascader',
      placeholder: 'Select a value',
      startPlaceholder: 'Start date',
      endPlaceholder: 'End date',
      props: {
        options: 'Options',
        placeholder: 'Placeholder',
        clearable: 'Clearable',
        filterable: 'Filterable',
        multiple: 'Multiple',
        checkStrictly: 'Parent selection',
        collapseTags: 'Collapse tags',
        maxTagCount: 'Visible tag count',
        emitPath: 'Emit path',
        showAllLevels: 'Show all levels',
      },
      values: {},
    },
  },
})
