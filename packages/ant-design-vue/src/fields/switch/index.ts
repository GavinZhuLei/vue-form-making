import { defineField, useFieldLocale } from '@form-making/core'
import { ToggleLeft } from 'lucide-vue-next'
import SwitchControl from './SwitchControl.vue'
import type { SwitchFieldProps } from './types'
import { switchLocale } from './locale'
import { valueEvents } from '@form-making/renderer/shared'

export type { SwitchFieldProps } from './types'

const { t } = useFieldLocale(switchLocale)

export const switchField = defineField<SwitchFieldProps>({
  type: 'switch',
  title: t('title'),
  icon: { kind: 'component', component: ToggleLeft },
  component: SwitchControl,
  valueType: 'boolean',

  validateValue: (value) => value === null || typeof value === 'boolean',

  events: valueEvents,
  defaultSchema: {
    name: 'switch',
    meta: { label: t('title') },
    props: {
      checkedChildren: undefined,
      unCheckedChildren: undefined,
      loading: false,
      readonly: false,
      size: undefined,
      defaultValue: false,
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    propsConfig: {
      checkedChildren: { label: t('props.checkedChildren'), setter: 'text' },
      unCheckedChildren: { label: t('props.unCheckedChildren'), setter: 'text' },
      loading: { label: t('props.loading'), setter: 'boolean' },
      readonly: { label: t('props.readonly'), setter: 'boolean' },
      size: { visible: false },
    },
    validatorsConfig: { required: true, custom: true },
  },
})

export { default as SwitchControl } from './SwitchControl.vue'
