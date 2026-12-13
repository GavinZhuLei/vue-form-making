import { defineField, useFieldLocale } from '@form-making/core'
import type { ButtonGroupOrientation } from '@form-making/ui'
import { buttonField } from '../button'
import { buttonLocale } from '../button/locale'
import ButtonGroupControl from './index.vue'
import { buttonGroupLocale } from './locale'
import { ButtonGroupIcon } from './icons'

export interface ButtonGroupFieldProps {
  orientation?: ButtonGroupOrientation
}

const { t } = useFieldLocale(buttonGroupLocale)
const { t: buttonT } = useFieldLocale(buttonLocale)

export const buttonGroupField = defineField<ButtonGroupFieldProps>({
  type: 'button-group',
  title: t('title'),
  icon: { kind: 'component', component: ButtonGroupIcon },
  component: ButtonGroupControl,
  printComponent: false,
  bindable: false,
  actionArea: {
    button: {
      component: buttonField.component,
      defaultProps: {
        label: buttonField.defaultSchema.props.label ?? '',
        variant: 'outline',
        shape: 'default',
      },
      propsConfig: buttonField.design?.propsConfig ?? {},
    },
    propsConfig: {
      shape: {
        ...buttonField.design?.propsConfig?.shape,
        setterProps: {
          defaultValue: 'default',
          options: [
            { label: buttonT('shape.default'), value: 'default' },
            { label: buttonT('shape.round'), value: 'round' },
          ],
        },
      },
    },
  },
  defaultSchema: {
    meta: {},
    props: { orientation: 'horizontal' },
    events: {},
    validators: [],
    styles: {},
    actionChildren: [
      { props: { label: t('firstButton'), variant: 'outline', shape: 'default' } },
      { props: { label: t('secondButton'), variant: 'outline', shape: 'default' } },
    ],
  },
  design: {
    propsConfig: {
      orientation: {
        label: t('orientation'),
        setter: 'enum',
        setterProps: {
          defaultValue: 'horizontal',
          options: [
            { value: 'horizontal', label: t('horizontal') },
            { value: 'vertical', label: t('vertical') },
          ],
        },
      },
    },
  },
})

export { ButtonGroupControl }
