import { methods } from '../../controlMethods'
import { defineField, useFieldLocale } from '@form-making/core'
import { focusValueEvents } from '@form-making/renderer/shared'
import { AlignLeft } from 'lucide-vue-next'
import TextareaControl from './TextareaControl.vue'
import type { TextareaFieldProps } from './types'
import { textareaLocale } from './locale'

export type { TextareaFieldProps } from './types'

const { t } = useFieldLocale(textareaLocale)

export const textareaField = defineField<TextareaFieldProps>({
  type: 'textarea',
  title: t('title'),
  icon: { kind: 'component', component: AlignLeft },
  component: TextareaControl,
  events: focusValueEvents,
  defaultSchema: {
    name: 'textarea',
    meta: { label: t('title') },
    props: {
      placeholder: t('placeholder'),
      rows: 3,
      autosize: false,
      showWordLimit: false,
      readonly: false,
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
      resizeTextarea: methods.resizeTextarea,
    },
    propsConfig: {
      placeholder: { label: t('props.placeholder'), setter: 'text' },
      rows: { label: t('props.rows'), setter: 'number', setterProps: { min: 1, integer: true } },
      autosize: { label: t('props.autosize'), setter: 'boolean' },
      minLength: {
        label: t('props.minLength'),
        setter: 'number',
        setterProps: { min: 0, integer: true },
      },
      maxLength: {
        label: t('props.maxLength'),
        setter: 'number',
        setterProps: { min: 0, integer: true },
      },
      showWordLimit: {
        label: t('props.showWordLimit'),
        setter: 'boolean',

        visible: ({ field }) =>
          typeof field.props?.maxLength === 'number' && field.props.maxLength > 0,
      },
      readonly: { label: t('props.readonly'), setter: 'boolean' },
    },
    validatorsConfig: {
      required: true,
      custom: true,
      minLength: true,
      maxLength: true,
      pattern: true,
    },
  },
})
