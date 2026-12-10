import { PanelTop } from 'lucide-vue-next'
import { defineField, useFieldLocale } from '@form-making/core'
import TabsControl from './index.vue'
import TabPaneControl from './TabPaneControl.vue'
import TabsCanvas from './TabsCanvas.vue'
import TabsPrint from './TabsPrint.vue'
import TabPanePrint from './TabPanePrint.vue'
import { tabsLocale } from './locale'
import { TabsLayoutIcon } from './icons'
import { countPaneFields, paneTemplate, validatePane, validateTabs } from './structure'
import type { TabPaneProps, TabsFieldProps } from './types'

const { t } = useFieldLocale(tabsLocale)

export const tabsField = defineField<TabsFieldProps>({
  type: 'tabs',
  title: t('title'),
  icon: { kind: 'component', component: TabsLayoutIcon },
  component: TabsControl,
  canvasComponent: TabsCanvas,
  printComponent: TabsPrint,
  formItem: false,
  bindable: false,
  // 离屏时保留当前页和已访问面板，沿用宿主按字段与记录管理的挂载生命周期。
  virtualization: { keepMounted: true },
  allowedChildren: ['tab-pane'],
  validateStructure: validateTabs,
  defaultSchema: {
    bind: false,
    meta: {},
    props: { defaultActiveValue: 'tab-1', tabPosition: 'top', type: '' },
    events: {},
    validators: [],
    styles: {},
    children: [
      paneTemplate('tab-1', t('page', { index: 1 })),
      paneTemplate('tab-2', t('page', { index: 2 })),
    ],
  },
  design: {
    removeConfirmCount: (node) => countPaneFields(node.children ?? []),

    propsConfig: {
      defaultActiveValue: {
        label: '',
        order: 2,
        setter: 'childList',
        setterProps: {
          childType: 'tab-pane',
          properties: [
            {
              name: 'label',
              label: t('label'),
              setter: 'string',
              setterProps: { trim: true, allowEmpty: false },
            },
          ],

          createProps: ({ field }) => {
            let index = 1

            while (field.children?.some((pane) => pane.props?.value === `tab-${index}`)) index++

            return { value: `tab-${index}`, label: t('page', { index }) }
          },

          defaultItem: { valueProp: 'value', parentProp: 'defaultActiveValue' },
        },

        normalize: ({ field, value }) =>
          field.children?.some((pane) => pane.props?.value === value)
            ? value
            : field.children?.[0]?.props?.value,
      },
      tabPosition: {
        label: t('position'),
        order: 0,
        setter: 'enum',
        setterProps: {
          options: (['top', 'bottom', 'left', 'right'] as const).map((value) => ({
            value,
            label: t(value),
          })),
        },
      },
      type: {
        label: t('variant'),

        // Select 使用 null 表示有标题的空值项，Schema 仍保留原生空字符串。
        normalize: ({ value }) => (value == null ? '' : value),

        order: 1,
        setter: 'enum',
        setterProps: {
          defaultValue: null,
          options: [
            { value: null, label: t('standard') },
            { value: 'card', label: t('card') },
            { value: 'border-card', label: t('borderCard') },
          ],
        },
      },
    },
  },
})

export const tabPaneField = defineField<TabPaneProps>({
  type: 'tab-pane',
  title: t('pane'),
  icon: { kind: 'component', component: PanelTop },
  component: TabPaneControl,
  printComponent: TabPanePrint,
  formItem: false,
  bindable: false,
  allowedParents: ['tabs'],
  validateStructure: validatePane,
  defaultSchema: {
    ...paneTemplate('tab-1', t('page', { index: 1 })),
    meta: {},
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    nodeActions: { move: false },

    removeConfirmCount: (node) => countPaneFields(node.children ?? []),

    uniqueProps: ['value'],
    propsConfig: { value: { visible: false }, label: { label: t('label') } },
    stylesConfig: {
      backgroundColor: { setterProps: { showCanvasValue: true } },
      borderWidth: { setterProps: { showCanvasValue: true } },
    },
  },
})

export { TabsControl, TabPaneControl }
export type { TabPaneProps, TabsFieldProps }
