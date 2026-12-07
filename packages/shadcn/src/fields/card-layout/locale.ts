import { defineFieldLocale } from '@form-making/core'

export const cardLayoutLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '卡片布局',
      props: {
        position: '位置',
        header: '标题右侧',
        footer: '底部',
        title: '标题',
        description: '说明',
        padding: '内边距',
        headerActionsCollapse: '折叠标题按钮',
        footerActionsLayout: '底部按钮布局',
        vertical: '纵向铺满',
        horizontal: '横向铺满',
        left: '左对齐',
        center: '居中',
        right: '右对齐',
      },
    },
    'en-US': {
      title: 'Card Layout',
      props: {
        position: 'Position',
        header: 'Header',
        footer: 'Footer',
        title: 'Title',
        description: 'Description',
        padding: 'Padding',
        headerActionsCollapse: 'Collapse header actions',
        footerActionsLayout: 'Footer action layout',
        vertical: 'Vertical full width',
        horizontal: 'Horizontal full width',
        left: 'Align left',
        center: 'Center',
        right: 'Align right',
      },
    },
  },
})
