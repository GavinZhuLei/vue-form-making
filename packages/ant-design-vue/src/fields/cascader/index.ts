import { defineField, useFieldLocale } from '@form-making/core'
import { ListTree } from 'lucide-vue-next'
import CascaderControl from './CascaderControl.vue'
import type { CascaderFieldProps } from './types'
import { cascaderLocale } from './locale'
import { valueEvents, createDefaultOptions, isOptionValueArray } from '@form-making/renderer/shared'

export type { CascaderFieldProps } from './types'

const { t } = useFieldLocale(cascaderLocale)

export const cascaderField = defineField<CascaderFieldProps>({
  type: 'cascader',
  title: t('title'),
  icon: { kind: 'component', component: ListTree },
  component: CascaderControl,
  valueType: 'object',

  validateValue: (value) => value === null || isOptionValueArray(value),

  events: valueEvents,
  defaultSchema: {
    name: 'cascader',
    meta: { label: t('title') },
    props: {
      options: createDefaultOptions((index) => t('option', { index })),
      optionsMode: undefined,
      optionsSource: undefined,
      placeholder: undefined,
      clearable: true,
      filterable: false,
      expandTrigger: 'click',
      changeOnSelect: false,
      placement: undefined,
      bordered: true,
      readonly: false,
      size: undefined,
      defaultValue: [],
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    propsConfig: {
      options: { label: '', section: 'opts', setterProps: { showDescription: false } },
      placeholder: { label: t('props.placeholder'), setter: 'text' },
      clearable: { label: t('props.clearable'), setter: 'boolean' },
      filterable: { label: t('props.filterable'), setter: 'boolean' },
      expandTrigger: {
        label: t('props.expandTrigger'),
        setter: 'enum',
        setterProps: { options: ['click', 'hover'].map((value) => ({ label: value, value })) },
      },
      changeOnSelect: { label: t('props.changeOnSelect'), setter: 'boolean' },
      placement: {
        label: t('props.placement'),
        setter: 'enum',
        setterProps: {
          options: ['bottomLeft', 'bottomRight', 'topLeft', 'topRight'].map((value) => ({
            label: value,
            value,
          })),
        },
      },
      bordered: { label: t('props.bordered'), setter: 'boolean' },
      readonly: { label: t('props.readonly'), setter: 'boolean' },
      size: { visible: false },
    },
    validatorsConfig: { required: true, custom: true },
  },
})

export { default as CascaderControl } from './CascaderControl.vue'
