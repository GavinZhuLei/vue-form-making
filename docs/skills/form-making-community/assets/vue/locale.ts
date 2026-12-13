import { defineMessages } from '@form-making/core'
import enUS from '@form-making/designer/locale/en-US'
import zhCN from '@form-making/designer/locale/zh-CN'

export const demoLocales = { 'zh-CN': zhCN, 'en-US': enUS }
export type DemoLanguage = keyof typeof demoLocales

export const demoMessages = {
  'zh-CN': {
    page: {
      design: '设计',
      fill: '填写',
      save: '保存 Schema',
      load: '加载 Schema',
      schema: 'Schema JSON',
      submit: '提交',
      invalidJson: '请输入有效的 Schema JSON。',
      invalidSchema: '表单 Schema 结构无效。',
      unregisteredFieldType: 'Schema 含有当前示例未注册的字段类型。',
      invalidFieldStructure: '字段结构不符合约束，请检查字段及其所属容器。',
      duplicateFieldType: '重复的 FormMaking 字段类型',
    },
    palette: { order: '订单物料', basic: '基础物料' },
    reference: {
      title: '订单编号',
      placeholder: '请输入订单编号',
      property: '订单编号占位提示',
      prefix: '订单编号前缀',
    },
    panel: { title: '订单分区', heading: '分区标题' },
    action: { title: '填入订单编号', value: '订单编号', button: '填入编号' },
    formula: { label: '数值翻倍', group: '订单函数', description: '将数值乘以二。' },
    quantity: { input: '数量', doubled: '翻倍数量' },
  },
  'en-US': {
    page: {
      design: 'Design',
      fill: 'Fill',
      save: 'Save Schema',
      load: 'Load Schema',
      schema: 'Schema JSON',
      submit: 'Submit',
      invalidJson: 'Enter valid Schema JSON.',
      invalidSchema: 'The form Schema is invalid.',
      unregisteredFieldType: 'The Schema contains a field type this example has not registered.',
      invalidFieldStructure:
        'The field structure is invalid. Check the fields and their containers.',
      duplicateFieldType: 'Duplicate FormMaking field type',
    },
    palette: { order: 'Order materials', basic: 'Basic materials' },
    reference: {
      title: 'Order reference',
      placeholder: 'Enter a reference',
      property: 'Reference placeholder',
      prefix: 'Reference prefix',
    },
    panel: { title: 'Order panel', heading: 'Panel heading' },
    action: { title: 'Fill order reference', value: 'Reference', button: 'Fill reference' },
    formula: {
      label: 'Double a number',
      group: 'Order functions',
      description: 'Multiply a number by two.',
    },
    quantity: { input: 'Quantity', doubled: 'Doubled quantity' },
  },
}

export const { t: demoText } = defineMessages({ defaultLocale: 'zh-CN', messages: demoMessages })

export function resolveDemoLanguage(language?: string): DemoLanguage {
  const browserLanguage =
    typeof window === 'undefined' ? undefined : document.documentElement.lang || navigator.language
  const requested = language?.trim() || browserLanguage || 'zh-CN'

  return /^en(?:[-_]|$)/i.test(requested) ? 'en-US' : 'zh-CN'
}
