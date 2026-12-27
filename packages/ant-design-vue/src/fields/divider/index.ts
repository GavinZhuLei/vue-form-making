import { defineField, useFieldLocale } from '@form-making/core'
import { SeparatorHorizontal } from 'lucide-vue-next'
import DividerControl from './DividerControl.vue'
import DividerPrint from './DividerPrint.vue'
import { dividerLocale } from './locale'

export interface DividerFieldProps {
  orientation?: 'horizontal' | 'vertical'
  title?: string
  titleAlign?: 'left' | 'center' | 'right'
}

const { t } = useFieldLocale(dividerLocale)

export const dividerField = defineField<DividerFieldProps>({
  type: 'divider',
  title: t('name'),
  icon: { kind: 'component', component: SeparatorHorizontal },
  component: DividerControl,
  printComponent: DividerPrint,
  bindable: false,
  formItem: false,
  defaultSchema: {
    meta: {},
    props: { orientation: 'horizontal', title: '', titleAlign: 'center' },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    propsConfig: {
      orientation: {
        label: t('orientation'),
        setter: 'enum',
        setterProps: {
          options: [
            { label: t('horizontal'), value: 'horizontal' },
            { label: t('vertical'), value: 'vertical' },
          ],
        },
      },
      title: {
        label: t('title'),
        setter: 'text',
        visible: ({ field }) => field.props?.orientation !== 'vertical',
      },
      titleAlign: {
        label: t('titleAlign'),
        visible: ({ field }) => field.props?.orientation !== 'vertical',
        setter: 'enum',
        setterProps: {
          options: [
            { label: t('left'), value: 'left' },
            { label: t('center'), value: 'center' },
            { label: t('right'), value: 'right' },
          ],
        },
      },
    },
  },
})

export { DividerControl }
