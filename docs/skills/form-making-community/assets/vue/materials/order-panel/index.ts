import { defineField } from '@form-making/core'
import { demoText } from '../../locale'
import { orderReferenceField } from '../order-reference'
import OrderPanelControl from './index.vue'

export const orderPanelField = defineField<{ heading?: string }>({
  type: 'order-panel',
  title: demoText('panel.title'),
  component: OrderPanelControl,
  formItem: false,
  bindable: false,
  allowedChildren: [orderReferenceField.type],
  defaultSchema: {
    meta: {},
    props: { heading: demoText('panel.title') },
    events: {},
    validators: [],
    styles: {},
    children: [],
  },
  design: {
    propsConfig: { heading: { label: demoText('panel.heading'), setter: 'text' } },
  },
})
