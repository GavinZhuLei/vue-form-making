import { TriangleAlert } from 'lucide-vue-next'
import { defineField, useFieldLocale } from '@form-making/core'
import { Select, type AlertType } from '@form-making/ui'
import AlertControl from './AlertControl.vue'
import AlertPrint from './AlertPrint.vue'
import { alertLocale } from './locale'

export interface AlertFieldProps {
  title?: string
  description?: string
  type?: AlertType
  showIcon?: boolean
  closable?: boolean
  closeText?: string
  color?: string
}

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
      title: t('defaultTitle'),
      description: t('defaultDescription'),
      type: 'info',
      showIcon: true,
      closable: false,
      closeText: '',
      color: '',
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    propsConfig: {
      title: { label: t('props.title') },
      description: { label: t('props.description') },
      type: {
        label: t('props.type'),
        setter: Select,
        setterProps: {
          options: [
            { label: t('type.info'), value: 'info' },
            { label: t('type.success'), value: 'success' },
            { label: t('type.warning'), value: 'warning' },
            { label: t('type.error'), value: 'error' },
          ],
        },
      },
      showIcon: { label: t('props.showIcon') },
      closable: { label: t('props.closable') },
      closeText: { label: t('props.closeText') },
      color: { label: t('props.color') },
    },
  },
})

export { default as AlertControl } from './AlertControl.vue'
