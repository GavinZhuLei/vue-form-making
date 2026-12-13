import { defineField, useFieldLocale } from '@form-making/core'
import { buttonField } from '../button'
import ButtonGroupControl from './index.vue'
import { buttonGroupLocale } from './locale'
import { ButtonGroupIcon } from './icons'

export interface ButtonGroupFieldProps {
  direction?: 'horizontal' | 'vertical'
}

const { t } = useFieldLocale(buttonGroupLocale)
const buttonDefaultProps = {
  label: buttonField.defaultSchema.props.label ?? '',
  type: buttonField.defaultSchema.props.type ?? 'default',
  plain: buttonField.defaultSchema.props.plain ?? false,
  round: buttonField.defaultSchema.props.round ?? false,
}
const buttonPropsConfig = {
  label: buttonField.design?.propsConfig?.label,
  type: buttonField.design?.propsConfig?.type,
  plain: buttonField.design?.propsConfig?.plain,
  round: buttonField.design?.propsConfig?.round,
}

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
      defaultProps: buttonDefaultProps,
      propsConfig: buttonPropsConfig,
    },
  },
  defaultSchema: {
    meta: {},
    props: { direction: 'horizontal' },
    events: {},
    validators: [],
    styles: {},
    actionChildren: [
      { props: { ...buttonDefaultProps, label: t('firstButton') } },
      { props: { ...buttonDefaultProps, label: t('secondButton') } },
    ],
  },
  design: {
    propsConfig: {
      direction: {
        label: t('direction'),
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
