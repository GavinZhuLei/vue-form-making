import { defineFieldLocale } from '@form-making/core'

export const deviceSelectLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '双端选择',
      placeholder: '请选择城市',
      mobileTitle: '点击选择城市',
      clearable: '允许清空',
      mobileTitleLabel: '选择标题',
      placeholderLabel: '占位提示',
      shanghai: '上海',
      beijing: '北京',
      hangzhou: '杭州',
    },
    'en-US': {
      title: 'Device-aware select',
      placeholder: 'Choose a city',
      mobileTitle: 'Tap to choose a city',
      clearable: 'Allow clearing',
      mobileTitleLabel: 'Selection title',
      placeholderLabel: 'Placeholder',
      shanghai: 'Shanghai',
      beijing: 'Beijing',
      hangzhou: 'Hangzhou',
    },
  },
})
