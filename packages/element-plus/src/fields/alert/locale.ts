import { defineFieldLocale } from '@form-making/core'

export const alertLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '提示',
      placeholder: '请输入',
      startPlaceholder: '开始日期',
      endPlaceholder: '结束日期',
      props: {
        title: '标题',
        description: '说明',
        type: '状态',
        showIcon: '显示图标',
        closable: '允许关闭',
        closeText: '关闭文案',
        center: '居中',
        effect: '效果',
      },
      values: {
        type: {
          '0': '信息',
          '1': '成功',
          '2': '警告',
          '3': '错误',
        },
        effect: {
          '0': '浅色',
          '1': '深色',
        },
      },
    },
    'en-US': {
      title: 'Alert',
      placeholder: 'Enter a value',
      startPlaceholder: 'Start date',
      endPlaceholder: 'End date',
      props: {
        title: 'Title',
        description: 'Description',
        type: 'Type',
        showIcon: 'Show icon',
        closable: 'Closable',
        closeText: 'Close text',
        center: 'Centered',
        effect: 'Effect',
      },
      values: {
        type: {
          '0': 'Info',
          '1': 'Success',
          '2': 'Warning',
          '3': 'Error',
        },
        effect: {
          '0': 'Light',
          '1': 'Dark',
        },
      },
    },
  },
})
