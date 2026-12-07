import { defineFieldLocale } from '@form-making/core'

export const dateRangePickerLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '日期范围',
      option: '选项 {index}',
      props: {
        type: '类型',
        format: '日期格式',
        placeholder: '占位提示',
        startPlaceholder: '开始占位提示',
        endPlaceholder: '结束占位提示',
        clearable: '允许清空',
        separator: '分隔文字',
        inputReadOnly: '输入框只读',
        bordered: '显示边框',
        placement: '浮层位置',
        readonly: '只读',
        size: '尺寸',
      },
    },
    'en-US': {
      title: 'Date range picker',
      option: 'Option {index}',
      props: {
        type: 'Type',
        format: 'Date format',
        placeholder: 'Placeholder',
        startPlaceholder: 'Start placeholder',
        endPlaceholder: 'End placeholder',
        clearable: 'Allow clear',
        separator: 'Separator',
        inputReadOnly: 'Read-only input',
        bordered: 'Bordered',
        placement: 'Placement',
        readonly: 'Read only',
        size: 'Size',
      },
    },
  },
})
