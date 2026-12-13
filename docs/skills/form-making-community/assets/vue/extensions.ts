import { defineAction, defineExpressionFunction } from '@form-making/core'
import { demoText } from './locale'

export const fillOrderReference = defineAction({
  type: 'fillOrderReference',
  title: demoText('action.title'),
  defaultParams: { value: 'PO-1001' },
  parameters: {
    value: { label: demoText('action.value'), setter: 'text', required: true },
  },
  async execute(params, context) {
    await context.form.setValue(['orderReference'], params.value)
  },
})

export const doubleFunction = defineExpressionFunction({
  name: 'DOUBLE',
  label: demoText('formula.label'),
  group: demoText('formula.group'),
  description: demoText('formula.description'),
  parameters: [{ name: 'value', type: 'number' }],
  returns: 'number',
  examples: ['DOUBLE(3) -> 6'],
  handler: ([value]) => Number(value) * 2,
})
