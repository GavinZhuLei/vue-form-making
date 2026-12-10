import { defineFieldLocale } from '@form-making/core'

export const subFormLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      inline: '基础子表',
      card: '卡片子表',
      addText: '新增按钮文案',
      allowAdd: '显示新增按钮',
      allowDelete: '允许删除',
      allowCopy: '允许复制',
      allowSort: '允许排序',
      verticalBorder: '显示竖线边框',
      showSelection: '显示勾选操作栏',
      verticalAlign: '垂直对齐',
      top: '顶部对齐',
      center: '垂直居中',
      bottom: '底部对齐',
    },
    'en-US': {
      inline: 'Basic subform',
      card: 'Card subform',
      addText: 'Add button text',
      allowAdd: 'Show add button',
      allowDelete: 'Allow deleting',
      allowCopy: 'Allow copying',
      allowSort: 'Allow reordering',
      verticalBorder: 'Vertical borders',
      showSelection: 'Record selection',
      verticalAlign: 'Vertical align',
      top: 'Top',
      center: 'Center',
      bottom: 'Bottom',
    },
  },
})
