import { defineFieldLocale } from '@form-making/core'

export const cascaderLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '级联',
      option: '选项 {index}',
      props: {
        placeholder: '占位提示',
        clearable: '允许清空',
        filterable: '可搜索',
        expandTrigger: '展开方式',
        changeOnSelect: '选择即改变',
        placement: '浮层位置',
        bordered: '显示边框',
        readonly: '只读',
        size: '尺寸',
      },
    },
    'en-US': {
      title: 'Cascader',
      option: 'Option {index}',
      props: {
        placeholder: 'Placeholder',
        clearable: 'Allow clear',
        filterable: 'Searchable',
        expandTrigger: 'Expand trigger',
        changeOnSelect: 'Change on select',
        placement: 'Placement',
        bordered: 'Bordered',
        readonly: 'Read only',
        size: 'Size',
      },
    },
  },
})
