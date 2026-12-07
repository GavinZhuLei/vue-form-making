import { defineFieldLocale } from '@form-making/core'

export const datePickerLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '日期选择器',
      placeholder: '请选择日期',
      props: {
        mode: '选择模式',
        picker: '日期类型',
        showTime: '显示时间',
        placeholder: '占位提示',
        allowClear: '允许清空',
        readonly: '只读',
        maxTagCount: '标签上限',
        defaultValue: '默认值',
      },
      modes: {
        single: '单日期',
        multiple: '多日期',
      },
      kinds: {
        date: '日期',
        week: '周',
        month: '月',
        quarter: '季度',
        year: '年',
      },
    },
    'en-US': {
      title: 'Date Picker',
      placeholder: 'Select a date',
      props: {
        mode: 'Selection mode',
        picker: 'Date type',
        showTime: 'Show time',
        placeholder: 'Placeholder',
        allowClear: 'Clearable',
        readonly: 'Read only',
        maxTagCount: 'Tag limit',
        defaultValue: 'Default value',
      },
      modes: {
        single: 'Single date',
        multiple: 'Multiple dates',
      },
      kinds: {
        date: 'Date',
        week: 'Week',
        month: 'Month',
        quarter: 'Quarter',
        year: 'Year',
      },
    },
  },
})
