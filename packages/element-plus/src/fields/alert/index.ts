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
  printComponent: AlertPrint,
  bindable: false,
  formItem: false,
  defaultSchema: {
    meta: {},
    props: {
      title: t('title'),
      description: '',
      type: 'info',
      showIcon: true,
      closable: false,
      closeText: '',
      center: false,
      effect: 'light',
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    stylesConfig: {
      padding: { setterProps: { defaultValue: '8px 16px' } },
    },
    propsConfig: {
      title: { label: t('props.title'), setter: 'text' },
      description: { label: t('props.description'), setter: 'text' },
      type: {
        label: t('props.type'),
        setter: 'enum',
        setterProps: {
          options: [
            { label: t('values.type.0'), value: 'info' },
            { label: t('values.type.1'), value: 'success' },
            { label: t('values.type.2'), value: 'warning' },
            { label: t('values.type.3'), value: 'error' },
          ],
        },
      },
      showIcon: { label: t('props.showIcon'), setter: 'boolean' },
      closable: { label: t('props.closable'), setter: 'boolean' },
      closeText: { label: t('props.closeText'), setter: 'text' },
      center: { label: t('props.center'), setter: 'boolean' },
      effect: {
        label: t('props.effect'),
        setter: 'enum',
        setterProps: {
          options: [
            { label: t('values.effect.0'), value: 'light' },
            { label: t('values.effect.1'), value: 'dark' },
          ],
        },
      },
    },
  },
})
