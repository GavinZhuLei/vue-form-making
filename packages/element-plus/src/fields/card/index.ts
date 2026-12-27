import { defineField, useFieldLocale } from '@form-making/core'
import { cardActionArea } from './actionArea'
import { isObjectRecord } from '@form-making/renderer/shared'
import { PanelTop } from 'lucide-vue-next'
import CardControl from './CardControl.vue'
import CardPrint from './CardPrint.vue'
import type { CardFieldProps } from './types'
import { cardLocale } from './locale'

const { t } = useFieldLocale(cardLocale)
export const cardField = defineField<CardFieldProps>({
  type: 'card',
  title: t('name'),
  icon: { kind: 'component', component: PanelTop },
  component: CardControl,
  printComponent: CardPrint,
  formItem: false,
  actionArea: true,
  valueType: 'object',
  validateValue: isObjectRecord,
  virtualization: { children: 'list' },
  defaultSchema: {
    meta: {},
    props: {
      title: t('name'),
      description: '',
      padding: 16,
      footer: '',
      shadow: 'always',
      headerActionsCollapse: false,
      footerActionsLayout: 'vertical',
    },
    events: {},
    validators: [],
    styles: {},
    children: [],
  },
  design: {
    actionAreaConfig: cardActionArea,
    stylesConfig: { padding: { visible: false } },
    propsConfig: {
      title: { label: t('title'), setter: 'text' },
      description: { label: t('description'), setter: 'text' },
      padding: {
        label: t('padding'),
        setter: 'number',
        setterProps: { min: 0, defaultValue: 16, inlineEnd: 'px' },
      },
      size: { visible: false },
      headerActionsCollapse: { label: t('headerActionsCollapse'), setter: 'boolean' },
      footerActionsLayout: {
        label: t('footerActionsLayout'),
        setter: 'enum',
        setterProps: {
          defaultValue: 'vertical',
          options: (['vertical', 'horizontal', 'left', 'center', 'right'] as const).map(
            (value) => ({ value, label: t(value) }),
          ),
        },
      },
      footer: { label: t('footer'), setter: 'text' },
      shadow: {
        label: t('shadow'),
        setter: 'enum',
        setterProps: {
          options: ['always', 'hover', 'never'].map((value) => ({
            value,
            label: t(value as 'always' | 'hover' | 'never'),
          })),
        },
      },
    },
  },
})
