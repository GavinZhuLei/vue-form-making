import { defineFieldLocale } from '@form-making/core'

export const datePickerLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '日期',
      option: '选项 {index}',
      props: {
        type: '类型',
        format: '日期格式',
        placeholder: '占位提示',
        clearable: '允许清空',
        showToday: '显示今天按钮',
        showNow: '显示此刻按钮',
        inputReadOnly: '输入框只读',
        bordered: '显示边框',
        placement: '浮层位置',
        readonly: '只读',
        size: '尺寸',
      },
    },
    'en-US': {
      title: 'Date picker',
      option: 'Option {index}',
      props: {
        type: 'Type',
        format: 'Date format',
        placeholder: 'Placeholder',
        clearable: 'Allow clear',
        showToday: 'Show today',
        showNow: 'Show now',
        inputReadOnly: 'Read-only input',
        bordered: 'Bordered',
        placement: 'Placement',
        readonly: 'Read only',
        size: 'Size',
      },
    },
  },
})
