import { defineFieldLocale } from '@form-making/core'

export const checkboxLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '勾选框',
      label: '我已阅读并同意',
      description: '勾选即表示同意相关条款',
      props: {
        label: '勾选文字',
        description: '描述说明',
      },
    },
    'en-US': {
      title: 'Checkbox',
      label: 'I have read and agree',
      description: 'Check to indicate your agreement',
      props: {
        label: 'Checkbox label',
        description: 'Description',
      },
    },
  },
})
