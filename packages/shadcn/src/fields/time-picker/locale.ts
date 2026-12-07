import { defineFieldLocale } from '@form-making/core'

export const timePickerLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '时间选择器',
      placeholder: '请选择时间',
      props: {
        hourCycle: '小时制',
        hourStep: '小时步长',
        minuteStep: '分钟步长',
        secondStep: '秒钟步长',
        showNow: '显示此刻',
        allowClear: '允许清空',
        readonly: '只读',
        placeholder: '占位提示',
        defaultValue: '默认值',
      },
      hourCycles: {
        twelve: '12 小时制',
        twentyFour: '24 小时制',
      },
    },
    'en-US': {
      title: 'Time Picker',
      placeholder: 'Select a time',
      props: {
        hourCycle: 'Hour cycle',
        hourStep: 'Hour step',
        minuteStep: 'Minute step',
        secondStep: 'Second step',
        showNow: 'Show now',
        allowClear: 'Clearable',
        readonly: 'Read only',
        placeholder: 'Placeholder',
        defaultValue: 'Default value',
      },
      hourCycles: {
        twelve: '12-hour',
        twentyFour: '24-hour',
      },
    },
  },
})
