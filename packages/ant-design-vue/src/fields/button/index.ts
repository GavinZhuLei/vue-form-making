import { defineField, useFieldLocale } from '@form-making/core'
import { MousePointerClick } from 'lucide-vue-next'
import ButtonControl from './ButtonControl.vue'
import type { ButtonFieldProps } from './types'
import { buttonLocale } from './locale'
import { clickEvents } from '@form-making/renderer/shared'

export type { ButtonFieldProps } from './types'

const { t } = useFieldLocale(buttonLocale)

export const buttonField = defineField<ButtonFieldProps>({
  type: 'button',
  title: t('title'),
  icon: { kind: 'component', component: MousePointerClick },
  component: ButtonControl,
  bindable: false,
  printComponent: false,
  events: clickEvents,
  defaultSchema: {
    meta: {},
    props: {
      label: t('title'),
      type: 'default',
      shape: 'default',
      danger: false,
      ghost: false,
      block: false,
      loading: false,
      size: undefined,
      defaultValue: '',
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    propsConfig: {
      defaultValue: { visible: false },
      label: { label: t('props.label'), setter: 'text' },
      type: {
        label: t('props.type'),
        setter: 'enum',
        setterProps: {
          options: ['default', 'primary', 'dashed', 'text', 'link'].map((value) => ({
            label: value,
            value,
          })),
        },
      },
      shape: {
        label: t('props.shape'),
        setter: 'enum',
        setterProps: {
          options: ['default', 'circle', 'round'].map((value) => ({ label: value, value })),
        },
      },
      danger: { label: t('props.danger'), setter: 'boolean' },
      ghost: { label: t('props.ghost'), setter: 'boolean' },
      block: { label: t('props.block'), setter: 'boolean' },
      loading: { label: t('props.loading'), setter: 'boolean' },
      size: {
        label: t('props.size'),
        setter: 'enum',
        setterProps: { options: ['sm', 'md', 'lg'].map((value) => ({ label: value, value })) },
      },
    },
    validatorsConfig: {},
  },
})

export { default as ButtonControl } from './ButtonControl.vue'
