import { defineFieldLocale } from '@form-making/core'

export const accordionLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      hidden: '已隐藏',
      disabled: '已禁用',
      title: '折叠面板',
      item: '面板项',
      page: '面板 {index}',
      label: '面板标题',
      mode: '展开模式',
      single: '单项展开',
      multiple: '多项展开',
      expanded: '默认展开项',
      panels: '面板配置',
    },
    'en-US': {
      hidden: 'Hidden',
      disabled: 'Disabled',
      title: 'Accordion',
      item: 'Accordion item',
      page: 'Panel {index}',
      label: 'Panel title',
      mode: 'Expand mode',
      single: 'Single',
      multiple: 'Multiple',
      expanded: 'Default expanded panels',
      panels: 'Panels',
    },
  },
})
