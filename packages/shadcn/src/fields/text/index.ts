import { Type } from 'lucide-vue-next'
import { defineField, useFieldLocale } from '@form-making/core'
import { valueEvents } from '@form-making/renderer/shared'
import TextControl from './index.vue'
import TextPrint from './TextPrint.vue'
import { textLocale } from './locale'

export interface TextFieldProps {
  defaultValue?: string
  variant?: 'body' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}

const { t } = useFieldLocale(textLocale)

export const textField = defineField<TextFieldProps>({
  type: 'text',
  title: t('title'),
  icon: { kind: 'component', component: Type },
  component: TextControl,
  printComponent: TextPrint,
  formItem: false,
  events: valueEvents,
  defaultSchema: {
    name: 'text',
    bind: false,
    meta: {},
    props: { defaultValue: t('defaultContent'), variant: 'body' },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    propsConfig: {
      defaultValue: { label: t('content'), labelAlign: 'top', setter: 'text' },
      variant: {
        label: t('variant'),
        setter: 'enum',
        setterProps: {
          options: [
            { label: t('body'), value: 'body' },
            ...['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].map((value) => ({
              label: value.toUpperCase(),
              value,
            })),
          ],
        },
      },
    },
    stylesConfig: { fontFamily: { visible: true, defaultVisible: true } },
    validatorsConfig: {
      required: true,
      minLength: true,
      maxLength: true,
      pattern: true,
      custom: true,
    },
  },
})

export { default as TextControl } from './index.vue'
