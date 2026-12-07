import { defineFieldLocale } from '@form-making/core'

export const treeSelectLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '树选择',
      placeholder: '请选择',
      props: {
        placeholder: '占位提示',
        multiple: '多选',
        checkStrictly: '父子节点独立选择',
        filterable: '允许搜索',
        clearable: '允许清空',
        showIcon: '显示节点图标',
        defaultExpandAll: '默认展开全部',
        maxTagCount: '标签上限',
      },
    },
    'en-US': {
      title: 'Tree Select',
      placeholder: 'Select an item',
      props: {
        placeholder: 'Placeholder',
        multiple: 'Multiple',
        checkStrictly: 'Select parent independently',
        filterable: 'Searchable',
        clearable: 'Clearable',
        showIcon: 'Show node icons',
        defaultExpandAll: 'Expand all by default',
        maxTagCount: 'Tag limit',
      },
    },
  },
})
