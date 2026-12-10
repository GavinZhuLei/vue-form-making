import { defineField, useFieldLocale } from '@form-making/core'
import { AlignLeft } from 'lucide-vue-next'
import TextareaControl from './TextareaControl.vue'
import type { TextareaFieldProps } from './types'
import { textareaLocale } from './locale'
import { focusValueEvents } from '@form-making/renderer/shared'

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
      placeholder: undefined,
      clearable: false,
      maxLength: undefined,
      rows: undefined,
      autoSize: false,
      minRows: undefined,
      maxRows: undefined,
      showCount: false,
      bordered: true,
      readonly: false,
      size: undefined,
      defaultValue: '',
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    propsConfig: {
      placeholder: { label: t('props.placeholder'), setter: 'text' },
      clearable: { label: t('props.clearable'), setter: 'boolean' },
      maxLength: {
        label: t('props.maxLength'),
        setter: 'number',
        setterProps: { min: 1, integer: true },
      },
      rows: { label: t('props.rows'), setter: 'number', setterProps: { min: 1, integer: true } },
      autoSize: { label: t('props.autoSize'), setter: 'boolean' },
      minRows: {
        label: t('props.minRows'),
        setter: 'number',
        setterProps: { min: 1, integer: true },

        visible: ({ field }) => field.props?.autoSize === true,
      },
      maxRows: {
        label: t('props.maxRows'),
        setter: 'number',
        setterProps: { min: 1, integer: true },

        visible: ({ field }) => field.props?.autoSize === true,
      },
      showCount: { label: t('props.showCount'), setter: 'boolean' },
      bordered: { label: t('props.bordered'), setter: 'boolean' },
      readonly: { label: t('props.readonly'), setter: 'boolean' },
      size: { visible: false },
    },
    validatorsConfig: { required: true, custom: true },
  },
})

export { default as TextareaControl } from './TextareaControl.vue'
