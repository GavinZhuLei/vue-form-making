import { methods } from '../../controlMethods'
import { defineField, useFieldLocale } from '@form-making/core'
import { valueEvents } from '@form-making/renderer/shared'
import { ToggleLeft } from 'lucide-vue-next'
import SwitchControl from './SwitchControl.vue'
import type { SwitchFieldProps } from './types'
import { switchLocale } from './locale'

export type { SwitchFieldProps } from './types'

const { t } = useFieldLocale(switchLocale)

export const switchField = defineField<SwitchFieldProps>({
  type: 'switch',
  title: t('title'),
  icon: { kind: 'component', component: ToggleLeft },
  component: SwitchControl,
  valueType: 'boolean',
  events: valueEvents,
  defaultSchema: {
    name: 'switch',
    meta: { label: t('title') },
    props: {
      activeText: '',
      inactiveText: '',
      inlinePrompt: false,
      defaultValue: false,
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    methodsConfig: { focus: methods.focus },
    propsConfig: {
      activeText: { label: t('props.activeText'), setter: 'text' },
      inactiveText: { label: t('props.inactiveText'), setter: 'text' },
      inlinePrompt: { label: t('props.inlinePrompt'), setter: 'boolean' },
    },
    validatorsConfig: { required: true, custom: true },
  },
})
