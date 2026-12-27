import { methods } from '../../controlMethods'
import { defineField, useFieldLocale } from '@form-making/core'
import { focusValueEvents } from '@form-making/renderer/shared'
import { TextCursorInput } from 'lucide-vue-next'
import type { FieldSize } from '../../utils/size'
import InputControl from './InputControl.vue'
import { inputLocale } from './locale'

interface InputFieldProps {
  type?: 'text' | 'password' | 'textarea'
  placeholder?: string
  maxLength?: number
  minLength?: number
  clearable?: boolean
  showWordLimit?: boolean
  showPassword?: boolean
  autofocus?: boolean
  rows?: number
  autosize?: boolean | { minRows?: number; maxRows?: number }
  readonly?: boolean
  inlineStart?: string
  inlineEnd?: string
  size?: FieldSize
  defaultValue?: string
}

const { t } = useFieldLocale(inputLocale)
const lengthSetter = { min: 1, integer: true }

export const inputField = defineField<InputFieldProps>({
  type: 'input',
  title: t('title'),
  icon: { kind: 'component', component: TextCursorInput },
  component: InputControl,
  events: focusValueEvents,
  defaultSchema: {
    name: 'input',
    meta: { label: t('title') },
    props: {
      type: 'text',
      placeholder: t('placeholder'),
      clearable: false,
      readonly: false,
      showWordLimit: false,
      showPassword: false,
      inlineStart: '',
      inlineEnd: '',
      defaultValue: '',
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    methodsConfig: {
      focus: methods.focus,
      blur: methods.blur,
      select: methods.select,
      clear: methods.clear,
    },
    propsConfig: {
      type: {
        label: t('props.type'),
        setter: 'enum',
        setterProps: {
          defaultValue: 'text',
          options: (['text', 'password', 'textarea'] as const).map((value) => ({
            label: t(`type.${value}`),
            value,
          })),
        },
      },
      placeholder: { label: t('props.placeholder') },
      clearable: { label: t('props.clearable') },
      readonly: { label: t('props.readonly') },
      maxLength: { label: t('props.maxLength'), setter: 'number', setterProps: lengthSetter },
      minLength: { label: t('props.minLength'), setter: 'number', setterProps: lengthSetter },
      showWordLimit: {
        label: t('props.showWordLimit'),

        visible: ({ field }) =>
          field.props?.type !== 'password' &&
          typeof field.props?.maxLength === 'number' &&
          field.props.maxLength > 0,
      },
      showPassword: {
        label: t('props.showPassword'),

        visible: ({ field }) => field.props?.type === 'password',
      },
      autofocus: { label: t('props.autofocus'), setter: 'boolean' },
      inlineStart: {
        label: t('props.inlineStart'),

        visible: ({ field }) => field.props?.type !== 'textarea',
      },
      inlineEnd: {
        label: t('props.inlineEnd'),

        visible: ({ field }) => field.props?.type !== 'textarea',
      },
      rows: {
        label: t('props.rows'),
        setter: 'number',
        setterProps: lengthSetter,

        visible: ({ field }) => field.props?.type === 'textarea',
      },
    },
    validatorsConfig: {
      required: true,
      minLength: true,
      maxLength: true,
      pattern: true,
      custom: true,
    },
  },
})
