import { defineFieldLocale } from '@form-making/core'

export const selectLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '选择器',
      option: '选项 {index}',
      props: {
        multiple: '多选',
        filterable: '可搜索',
        clearable: '允许清空',
        placeholder: '占位提示',
        maxTagCount: '最多显示标签数',
        maxTagTextLength: '标签最大长度',
        placement: '浮层位置',
        listHeight: '列表高度',
        virtual: '虚拟滚动',
        bordered: '显示边框',
        readonly: '只读',
        size: '尺寸',
      },
    },
    'en-US': {
      title: 'Select',
      option: 'Option {index}',
      props: {
        multiple: 'Multiple',
        filterable: 'Searchable',
        clearable: 'Allow clear',
        placeholder: 'Placeholder',
        maxTagCount: 'Maximum tag count',
        maxTagTextLength: 'Maximum tag text length',
        placement: 'Placement',
        listHeight: 'List height',
        virtual: 'Virtual scrolling',
        bordered: 'Bordered',
        readonly: 'Read only',
        size: 'Size',
      },
    },
  },
})
