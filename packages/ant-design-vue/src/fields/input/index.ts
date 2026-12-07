import { defineField, useFieldLocale } from '@form-making/core'
import { TextCursorInput } from 'lucide-vue-next'
import InputControl from './InputControl.vue'
import type { InputFieldProps } from './types'
import { inputLocale } from './locale'
import { focusValueEvents } from '@form-making/renderer/shared'

export type { InputFieldProps } from './types'

const { t } = useFieldLocale(inputLocale)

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
      placeholder: undefined,
      type: 'text',
      // 原生 Input 显式传 false 也会增加外层结构，保留缺省以保持原有布局。
      clearable: undefined,
      maxLength: undefined,
      showCount: false,
      prefix: undefined,
      suffix: undefined,
      addonBefore: undefined,
      addonAfter: undefined,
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
      type: {
        label: t('props.type'),
        setter: 'enum',
        setterProps: { options: ['text', 'password'].map((value) => ({ label: value, value })) },
      },
      clearable: { label: t('props.clearable'), setter: 'boolean' },
      maxLength: {
        label: t('props.maxLength'),
        setter: 'number',
        setterProps: { min: 1, integer: true },
      },
      showCount: { label: t('props.showCount'), setter: 'boolean' },
      prefix: { label: t('props.prefix'), setter: 'text' },
      suffix: { label: t('props.suffix'), setter: 'text' },
      addonBefore: { label: t('props.addonBefore'), setter: 'text' },
      addonAfter: { label: t('props.addonAfter'), setter: 'text' },
      bordered: { label: t('props.bordered'), setter: 'boolean' },
      readonly: { label: t('props.readonly'), setter: 'boolean' },
      size: { visible: false },
    },
    validatorsConfig: { required: true, custom: true },
  },
})

export { default as InputControl } from './InputControl.vue'
