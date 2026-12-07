import { defineField, useFieldLocale } from '@form-making/core'
import { clickEvents } from '@form-making/renderer/shared'
import type { ButtonProps } from 'element-plus/es/components/button/index'
import { MousePointerClick } from 'lucide-vue-next'
import type { FieldSize } from '../../utils/size'
import ButtonControl from './ButtonControl.vue'
import { buttonLocale } from './locale'

interface ButtonFieldProps {
  label?: string
  type?: ButtonProps['type']
  plain?: boolean
  round?: boolean
  circle?: boolean
  text?: boolean
  link?: boolean
  size?: FieldSize
}

const { t } = useFieldLocale(buttonLocale)
const buttonTypes = ['default', 'primary', 'success', 'info', 'warning', 'danger'] as const

export const buttonField = defineField<ButtonFieldProps>({
  type: 'button',
  title: t('title'),
  icon: { kind: 'component', component: MousePointerClick },
  component: ButtonControl,
  printComponent: false,
  bindable: false,
  events: clickEvents,
  defaultSchema: {
    meta: {},
    props: {
      label: t('title'),
      type: 'default',
      plain: false,
      round: false,
      circle: false,
      text: false,
      link: false,
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    propsConfig: {
      label: { label: t('props.label'), section: 'props' },
      type: {
        label: t('props.type'),
        setter: 'enum',
        setterProps: {
          defaultValue: 'default',
          options: buttonTypes.map((value) => ({ label: t(`type.${value}`), value })),
        },
      },
      plain: { label: t('props.plain') },
      round: { label: t('props.round') },
      circle: { label: t('props.circle') },
      text: { label: t('props.text') },
      link: { label: t('props.link') },
      size: { visible: false },
    },
  },
})
