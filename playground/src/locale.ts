import { defineMessages } from '@form-making/core'
import zhCN from '@form-making/designer/locale/zh-CN'
import designerEnUS from '@form-making/designer/locale/en-US'

export const exampleZhCN = zhCN
export const exampleEnUS = designerEnUS

export const { t: paletteT } = defineMessages({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      palette: {
        basic: '基础',
        choice: '选择',
        container: '容器',
        subForm: '子表单',
        general: '通用',
        custom: '自定义',
      },
    },
    'en-US': {
      palette: {
        basic: 'Basic',
        choice: 'Choice',
        container: 'Container',
        subForm: 'Subforms',
        general: 'General',
        custom: 'Custom',
      },
    },
  },
})
