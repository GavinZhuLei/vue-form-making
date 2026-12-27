import { methods } from '../../controlMethods'
import { createFieldId, defineField, useFieldLocale } from '@form-making/core'
import { PanelTop } from 'lucide-vue-next'
import AccordionControl from './index.vue'
import AccordionItemControl from './AccordionItemControl.vue'
import AccordionItemCanvas from './AccordionItemCanvas.vue'
import AccordionPrint from './AccordionPrint.vue'
import AccordionItemPrint from './AccordionItemPrint.vue'
import ExpandedSetter from './ExpandedSetter.vue'
import { accordionLocale } from './locale'
import { AccordionLayoutIcon } from './icons'
import { countFields, expandedValues, itemProps, itemTemplate } from './structure'
import type { AccordionFieldProps, AccordionItemProps } from './types'

const { t } = useFieldLocale(accordionLocale)

function createItemValue(): string {
  return `panel-${createFieldId()}`
}

export const accordionField = defineField<AccordionFieldProps & { panels?: never }>({
  type: 'accordion',
  title: t('title'),
  icon: { kind: 'component', component: AccordionLayoutIcon },
  component: AccordionControl,
  printComponent: AccordionPrint,
  formItem: false,
  bindable: false,
  virtualization: { keepMounted: true },
  allowedChildren: ['accordion-item'],

  validateStructure: (node) => {
    if (!node.children?.length || node.items !== undefined)
      return ['折叠面板必须至少包含一个面板项']
    if (node.name?.trim() && node.bind !== false) return ['折叠面板不能绑定数据']

    const values = node.children.map(itemProps).map((item) => item.value)

    return new Set(values).size === values.length ? [] : ['面板项标识必须唯一']
  },

  get defaultSchema() {
    const first = createItemValue()
    const second = createItemValue()

    return {
      bind: false,
      meta: {},
      props: { panels: undefined, type: 'multiple' as const, defaultExpandedValues: [first] },
      events: {},
      validators: [],
      styles: {},
      children: [
        itemTemplate(first, t('page', { index: 1 })),
        itemTemplate(second, t('page', { index: 2 })),
      ],
    }
  },

  design: {
    methodsConfig: { setActiveNames: methods.setActiveNames },
    canvasComponent: AccordionControl,
    sortableHost: '.fm-accordion-layout',
    removeConfirmCount: (node) => countFields(node.children ?? []),

    propsConfig: {
      type: {
        label: t('mode'),
        order: 0,
        setter: 'enum',
        setterProps: {
          options: [
            { value: 'single', label: t('single') },
            { value: 'multiple', label: t('multiple') },
          ],
        },
      },
      panels: {
        label: t('panels'),
        order: 2,
        labelAlign: 'top',
        setter: 'childList',
        setterProps: {
          childType: 'accordion-item',
          properties: [
            {
              name: 'label',
              label: t('label'),
              setter: 'string',
              required: true,
            },
          ],

          createProps: ({ field }) => {
            const index = (field.children?.length ?? 0) + 1

            return { value: createItemValue(), label: t('page', { index }) }
          },
        },
      },
      defaultExpandedValues: {
        label: t('expanded'),
        order: 1,
        setter: ExpandedSetter,
        setterProps: {
          multiple: ({ field }) => field.props?.type !== 'single',

          options: ({ field }) => (field.children ?? []).map(itemProps),
        },

        normalize: ({ field, value }) => expandedValues(field, value),
      },
    },
  },
})

export const accordionItemField = defineField<AccordionItemProps>({
  type: 'accordion-item',
  title: t('item'),
  icon: { kind: 'component', component: PanelTop },
  component: AccordionItemControl,

  resolveLayout: () => ({ style: { marginBottom: 0 } }),

  printComponent: AccordionItemPrint,
  formItem: false,
  bindable: false,
  allowedParents: ['accordion'],

  validateStructure: (node) => {
    if (node.children === undefined || node.items !== undefined) return ['面板项必须使用 children']
    if (node.name?.trim() && node.bind !== false) return ['面板项不能绑定数据']

    const { value, label } = itemProps(node)

    return value.trim() && label.trim() ? [] : ['面板标识和标题不能为空']
  },

  get defaultSchema() {
    return {
      ...itemTemplate(createItemValue(), t('page', { index: 1 })),
      meta: {},
      events: {},
      validators: [],
      styles: {},
    }
  },

  design: {
    canvasComponent: AccordionItemCanvas,
    uniqueProps: ['value'],

    removeConfirmCount: (node) => countFields(node.children ?? []),

    propsConfig: { value: { visible: false }, label: { label: t('label') } },
  },
})

export { AccordionControl, AccordionItemControl }
export type { AccordionFieldProps, AccordionItemProps }
