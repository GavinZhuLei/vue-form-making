import { defineField, useFieldLocale } from '@form-making/core'
import { TriangleAlert } from 'lucide-vue-next'
import AlertControl from './AlertControl.vue'
import type { AlertFieldProps } from './types'
import { alertLocale } from './locale'
import AlertPrint from './AlertPrint.vue'

export type { AlertFieldProps } from './types'

const { t } = useFieldLocale(alertLocale)

export const alertField = defineField<AlertFieldProps>({
  type: 'alert',
  title: t('title'),
  icon: { kind: 'component', component: TriangleAlert },
  component: AlertControl,
  bindable: false,
  formItem: false,
  printComponent: AlertPrint,
  defaultSchema: {
    meta: {},
    props: {
      label: t('title'),
      description: undefined,
      type: undefined,
      showIcon: undefined,
      banner: false,
      closable: false,
      closeText: undefined,
      size: undefined,
      defaultValue: '',
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    stylesConfig: {
      padding: {
        setterProps: {
          defaultValue: ({ field }) => (field.props?.description ? '20px 24px' : '8px 12px'),
        },
      },
    },
    propsConfig: {
      defaultValue: { visible: false },
      label: { label: t('props.label'), setter: 'text' },
      description: { label: t('props.description'), setter: 'text' },
      type: {
        label: t('props.type'),
        setter: 'enum',
        setterProps: {
          options: ['info', 'success', 'warning', 'error'].map((value) => ({
            label: value,
            value,
          })),
        },
      },
      showIcon: { label: t('props.showIcon'), setter: 'boolean' },
      banner: { label: t('props.banner'), setter: 'boolean' },
      closable: { label: t('props.closable'), setter: 'boolean' },
      closeText: { label: t('props.closeText'), setter: 'text' },
      size: { visible: false },
    },
    validatorsConfig: {},
  },
})

export { default as AlertControl } from './AlertControl.vue'
