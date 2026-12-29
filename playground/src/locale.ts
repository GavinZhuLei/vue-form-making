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

export const headerMessages = {
  'zh-CN': {
    navigation: '设计器示例导航',
    brand: '设计器示例',
    tryPremium: '体验高级版',
    beta: '公开测试版',
    rc: '候选发布版',
    library: 'UI 库',
    loading: '加载 UI 库中…',
    appearance: '外观',
    settings: '外观设置',
    mode: '主题模式',
    theme: '主题',
    system: '跟随系统',
    light: '浅色',
    dark: '深色',
    primary: '主色',
    menu: '导航菜单',
    site: '站点导航',
  },
  'en-US': {
    navigation: 'Designer playground navigation',
    brand: 'Designer playground',
    tryPremium: 'Try Premium',
    beta: 'Public beta',
    rc: 'Release candidate',
    library: 'UI library',
    loading: 'Loading UI library…',
    appearance: 'Theme',
    settings: 'Appearance settings',
    mode: 'Theme mode',
    theme: 'Theme',
    system: 'System',
    light: 'Light',
    dark: 'Dark',
    primary: 'Primary color',
    menu: 'Navigation menu',
    site: 'Site navigation',
  },
} as const
