import { defineFieldLocale } from '@form-making/core'

export const colorPickerLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '颜色选择器',
      props: {
        defaultValue: '默认颜色',
        format: '颜色格式',
        allowClear: '允许清除',
        disabledAlpha: '禁用透明度',
        disabledFormat: '禁用格式切换',
        showText: '显示颜色值',
        showArrow: '显示下拉箭头',
        showPreview: '显示颜色预览',
      },
      format: {
        hex: 'HEX',
        rgb: 'RGB',
        hsb: 'HSB',
      },
    },
    'en-US': {
      title: 'Color Picker',
      props: {
        defaultValue: 'Default color',
        format: 'Color format',
        allowClear: 'Allow clear',
        disabledAlpha: 'Disable alpha',
        disabledFormat: 'Disable format switch',
        showText: 'Show color value',
        showArrow: 'Show dropdown arrow',
        showPreview: 'Show color preview',
      },
      format: {
        hex: 'HEX',
        rgb: 'RGB',
        hsb: 'HSB',
      },
    },
  },
})
