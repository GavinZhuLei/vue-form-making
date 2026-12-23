import { defineFieldLocale } from '@form-making/core'

export const textLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '文本',
      content: '文本内容',
      defaultContent: '这里填写文本内容',
      variant: '文本类型',
      body: '正文',
    },
    'en-US': {
      title: 'Text',
      content: 'Text content',
      defaultContent: 'Enter text here',
      variant: 'Text type',
      body: 'Body',
    },
  },
})
