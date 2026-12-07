import { defineFieldLocale } from '@form-making/core'

export const alertLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '提示',
      defaultTitle: '提示信息',
      defaultDescription: '这里填写提示内容。',
      props: {
        title: '标题',
        description: '描述',
        type: '类型',
        showIcon: '显示图标',
        closable: '允许关闭',
        closeText: '关闭文字',
        color: '自定义颜色',
      },
      type: {
        info: '信息',
        success: '成功',
        warning: '警告',
        error: '错误',
      },
    },
    'en-US': {
      title: 'Alert',
      defaultTitle: 'Notice',
      defaultDescription: 'Enter the alert description here.',
      props: {
        title: 'Title',
        description: 'Description',
        type: 'Type',
        showIcon: 'Show icon',
        closable: 'Closable',
        closeText: 'Close text',
        color: 'Custom color',
      },
      type: {
        info: 'Info',
        success: 'Success',
        warning: 'Warning',
        error: 'Error',
      },
    },
  },
})
