import { PanelTop } from 'lucide-vue-next'
import { defineField, useFieldLocale } from '@form-making/core'
import { cardActionArea } from './actionArea'
import { isObjectRecord } from '@form-making/renderer/shared'
import type { UiSize } from '@form-making/ui'
import CardLayoutControl from './index.vue'
import CardLayoutPrint from './CardLayoutPrint.vue'
import { cardLayoutLocale } from './locale'

export interface CardLayoutProps {
  title?: string
  description?: string
  padding?: number
  headerActionsCollapse?: boolean
  footerActionsLayout?: 'vertical' | 'horizontal' | 'left' | 'center' | 'right'
  size?: UiSize
}

const { t } = useFieldLocale(cardLayoutLocale)

export const cardLayoutField = defineField<CardLayoutProps>({
  type: 'card-layout',
  title: t('title'),
  icon: { kind: 'component', component: PanelTop },
  component: CardLayoutControl,
  printComponent: CardLayoutPrint,
  formItem: false,
  actionArea: true,
  virtualization: { children: 'list' },
  valueType: 'object',
  validateValue: isObjectRecord,
  defaultSchema: {
    bind: false,
    meta: {},
    props: {
      title: t('title'),
      description: '',
      padding: 16,
      headerActionsCollapse: false,
      footerActionsLayout: 'vertical',
    },
    events: {},
    validators: [],
    styles: {},
    children: [],
  },

  validateStructure: (node) =>
    node.children !== undefined && node.items === undefined ? [] : ['卡片布局必须使用 children'],

  design: {
    actionAreaConfig: cardActionArea,
    propsConfig: {
      title: { label: t('props.title'), setter: 'text' },
      description: { label: t('props.description'), setter: 'text' },
      padding: {
        label: t('props.padding'),
        setter: 'number',
        setterProps: { min: 0, defaultValue: 16, inlineEnd: 'px' },
      },
      size: { visible: false },
      headerActionsCollapse: {
        label: t('props.headerActionsCollapse'),
        setter: 'boolean',
        section: 'props',
      },
      footerActionsLayout: {
        label: t('props.footerActionsLayout'),
        setter: 'enum',
        section: 'props',
        setterProps: {
          defaultValue: 'vertical',
          options: [
            { value: 'vertical', label: t('props.vertical') },
            { value: 'horizontal', label: t('props.horizontal') },
            { value: 'left', label: t('props.left') },
            { value: 'center', label: t('props.center') },
            { value: 'right', label: t('props.right') },
          ],
        },
      },
    },
    stylesConfig: {
      padding: { visible: false },
    },
  },
})

export { CardLayoutControl }
