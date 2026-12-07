import { defineFieldLocale } from '@form-making/core'

export const sectionPanelLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      panel: '分区面板',
      section: '面板分区',
      first: '基本信息',
      second: '补充信息',
      sections: '分区管理',
      titles: '分区标题',
      title: '标题',
    },
    'en-US': {
      panel: 'Section panel',
      section: 'Panel section',
      first: 'Basic information',
      second: 'Additional information',
      sections: 'Manage sections',
      titles: 'Section titles',
      title: 'Title',
    },
  },
})
