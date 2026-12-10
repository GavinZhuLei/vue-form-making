import { defineField, useFieldLocale } from '@form-making/core'
import { ChevronsUpDown } from 'lucide-vue-next'
import SelectControl from './SelectControl.vue'
import type { SelectFieldProps } from './types'
import { selectLocale } from './locale'
import {
  valueEvents,
  createDefaultOptions,
  isOptionValue,
  isOptionValueArray,
  optionValueType,
} from '@form-making/renderer/shared'

export type { SelectFieldProps } from './types'

const { t } = useFieldLocale(selectLocale)

export const selectField = defineField<SelectFieldProps>({
  type: 'select',
  title: t('title'),
  icon: { kind: 'component', component: ChevronsUpDown },
  component: SelectControl,

  valueType: (field) =>
    field.props?.multiple
      ? 'object'
      : field.props?.optionsMode === 'dataSource'
        ? 'object'
        : optionValueType(field.props?.options),

  validateValue: (value, field) =>
    value === null || (field.props?.multiple ? isOptionValueArray(value) : isOptionValue(value)),

  events: valueEvents,
  defaultSchema: {
    name: 'select',
    meta: { label: t('title') },
    props: {
      options: createDefaultOptions((index) => t('option', { index })),
      optionsMode: undefined,
      optionsSource: undefined,
      multiple: false,
      filterable: undefined,
      clearable: false,
      placeholder: undefined,
      maxTagCount: undefined,
      maxTagTextLength: undefined,
      placement: undefined,
      listHeight: 256,
      virtual: undefined,
      bordered: true,
      readonly: false,
      size: undefined,
      defaultValue: null,
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    propsConfig: {
      defaultValue: {
        setterProps: { allowPrimitives: ({ field }) => field.props?.multiple !== true },
      },
      options: { label: '', section: 'opts', setterProps: { showDescription: false } },
      multiple: { label: t('props.multiple'), setter: 'boolean' },
      filterable: { label: t('props.filterable'), setter: 'boolean' },
      clearable: { label: t('props.clearable'), setter: 'boolean' },
      placeholder: { label: t('props.placeholder'), setter: 'text' },
      maxTagCount: {
        label: t('props.maxTagCount'),
        setter: 'number',
        setterProps: { min: 0, integer: true },

        visible: ({ field }) => field.props?.multiple === true,
      },
      maxTagTextLength: {
        label: t('props.maxTagTextLength'),
        setter: 'number',
        setterProps: { min: 0, integer: true },

        visible: ({ field }) => field.props?.multiple === true,
      },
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
      listHeight: {
        label: t('props.listHeight'),
        setter: 'number',
        setterProps: { min: 0, integer: true },
      },
      virtual: { label: t('props.virtual'), setter: 'boolean' },
      bordered: { label: t('props.bordered'), setter: 'boolean' },
      readonly: { label: t('props.readonly'), setter: 'boolean' },
      size: { visible: false },
    },
    validatorsConfig: { required: true, custom: true },
  },
})

export { default as SelectControl } from './SelectControl.vue'
