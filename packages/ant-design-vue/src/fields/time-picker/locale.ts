import { defineFieldLocale } from '@form-making/core'

export const timePickerLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '时间',
      option: '选项 {index}',
      props: {
        format: '日期格式',
        placeholder: '占位提示',
        clearable: '允许清空',
        hourStep: '小时步长',
        minuteStep: '分钟步长',
        secondStep: '秒步长',
        showNow: '显示此刻按钮',
        inputReadOnly: '输入框只读',
        bordered: '显示边框',
        placement: '浮层位置',
        readonly: '只读',
        size: '尺寸',
      },
    },
    'en-US': {
      title: 'Time picker',
      option: 'Option {index}',
      props: {
        format: 'Date format',
        placeholder: 'Placeholder',
        clearable: 'Allow clear',
        hourStep: 'Hour step',
        minuteStep: 'Minute step',
        secondStep: 'Second step',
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
