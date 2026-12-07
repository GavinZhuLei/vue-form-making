import { defineFieldLocale } from '@form-making/core'

export const colorPickerLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '颜色选择',
      placeholder: '请输入',
      startPlaceholder: '开始日期',
      endPlaceholder: '结束日期',
      props: {
        showAlpha: '支持透明度',
        colorFormat: '颜色格式',
        predefine: '预设颜色',
      },
      values: {
        colorFormat: {
          '0': 'HEX',
          '1': 'RGB',
          '2': 'HSL',
          '3': 'HSV',
        },
      },
    },
    'en-US': {
      title: 'Color picker',
      placeholder: 'Enter a value',
      startPlaceholder: 'Start date',
      endPlaceholder: 'End date',
      props: {
        showAlpha: 'Show alpha',
        colorFormat: 'Color format',
        predefine: 'Preset colors',
      },
      values: {
        colorFormat: {
          '0': 'HEX',
          '1': 'RGB',
          '2': 'HSL',
          '3': 'HSV',
        },
      },
    },
  },
})
