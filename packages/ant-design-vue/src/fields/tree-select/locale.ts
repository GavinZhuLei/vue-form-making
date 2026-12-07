import { defineFieldLocale } from '@form-making/core'

export const treeSelectLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '树选择',
      option: '选项 {index}',
      props: {
        placeholder: '占位提示',
        clearable: '允许清空',
        filterable: '可搜索',
        multiple: '多选',
        treeDefaultExpandAll: '默认展开全部',
        treeLine: '显示树连接线',
        maxTagCount: '最多显示标签数',
        placement: '浮层位置',
        virtual: '虚拟滚动',
        bordered: '显示边框',
        readonly: '只读',
        size: '尺寸',
      },
    },
    'en-US': {
      title: 'Tree select',
      option: 'Option {index}',
      props: {
        placeholder: 'Placeholder',
        clearable: 'Allow clear',
        filterable: 'Searchable',
        multiple: 'Multiple',
        treeDefaultExpandAll: 'Expand all by default',
        treeLine: 'Tree lines',
        maxTagCount: 'Maximum tag count',
        placement: 'Placement',
        virtual: 'Virtual scrolling',
        bordered: 'Bordered',
        readonly: 'Read only',
        size: 'Size',
      },
    },
  },
})
