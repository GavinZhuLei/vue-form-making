import { defineField } from '@form-making/core'
import { focusValueEvents } from '@form-making/renderer/shared'
import { demoText } from '../../locale'
import OrderReferenceControl from './index.vue'
import ReferencePrefixSetter from './ReferencePrefixSetter.vue'

interface OrderReferenceProps {
  prefix?: string
  placeholder?: string
  defaultValue?: string
  readonly?: boolean
}

export const orderReferenceField = defineField<OrderReferenceProps>({
  type: 'order-reference',
  title: demoText('reference.title'),
  valueType: 'string',
  component: OrderReferenceControl,
  events: focusValueEvents,
  defaultSchema: {
    name: 'orderReference',
    meta: { label: demoText('reference.title') },
    props: { prefix: 'PO-', placeholder: demoText('reference.placeholder'), defaultValue: '' },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    propsConfig: {
      placeholder: { label: demoText('reference.property'), setter: 'text' },
      prefix: {
        label: demoText('reference.prefix'),
        setter: ReferencePrefixSetter,
        setterProps: { prefixes: ['PO-', 'WEB-'] },
      },
    },
    validatorsConfig: { required: true },
  },
})
