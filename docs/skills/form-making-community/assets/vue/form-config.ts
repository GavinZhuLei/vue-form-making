import { defineConfig, type FormSchema } from '@form-making/core'
import { builtinExpressionFunctions, showMessageAction, submitAction } from '@form-making/renderer'
import { buttonField, numberInputField } from '@form-making/shadcn'
import { doubleFunction, fillOrderReference } from './extensions'
import { demoMessages, demoText, type DemoLanguage } from './locale'
import { orderPanelField } from './materials/order-panel'
import { orderReferenceField } from './materials/order-reference'

const fields = [orderReferenceField, orderPanelField, numberInputField, buttonField]

export function createDesignerConfig(language: DemoLanguage) {
  const types = new Set<string>()
  for (const { type } of fields) {
    if (types.has(type))
      throw new Error(`${demoMessages[language].page.duplicateFieldType}: ${type}`)
    types.add(type)
  }

  return defineConfig({
    fields,
    palette: [
      {
        key: 'order',
        title: demoText('palette.order'),
        fields: [orderPanelField.type, orderReferenceField.type],
      },
      {
        key: 'basic',
        title: demoText('palette.basic'),
        fields: [numberInputField.type, buttonField.type],
      },
    ],
    actions: [showMessageAction, submitAction, fillOrderReference],
    expressionFunctions: [...builtinExpressionFunctions, doubleFunction],
    schemaCache: { enabled: false },
  })
}

export function createDemoSchema(language: DemoLanguage): FormSchema {
  // 直接生成的实例 Schema 使用当前语言的普通字符串，便于持久化。
  const messages = demoMessages[language]

  return {
    version: '1.0',
    form: {},
    fields: [
      {
        id: 'order-panel-demo',
        type: orderPanelField.type,
        props: { heading: messages.panel.title },
        children: [
          {
            id: 'order-reference-demo',
            type: orderReferenceField.type,
            name: 'orderReference',
            meta: { label: messages.reference.title },
            props: {
              ...orderReferenceField.defaultSchema.props,
              placeholder: messages.reference.placeholder,
            },
          },
        ],
      },
      {
        id: 'quantity-demo',
        type: numberInputField.type,
        name: 'quantity',
        meta: { label: messages.quantity.input },
        props: { defaultValue: 3 },
      },
      {
        id: 'doubled-demo',
        type: numberInputField.type,
        name: 'doubledQuantity',
        meta: { label: messages.quantity.doubled },
        props: { readonly: true },
        dynamicValue: { enabled: true, expression: 'DOUBLE($values.quantity)' },
      },
      {
        id: 'fill-reference-demo',
        type: buttonField.type,
        props: { label: messages.action.button },
        events: {
          click: {
            actions: [
              { id: 'fill-reference', type: fillOrderReference.type, params: { value: 'PO-1001' } },
            ],
          },
        },
      },
    ],
  }
}
