import { defineField, useFieldLocale } from '@form-making/core'
import { FolderTree } from 'lucide-vue-next'
import TreeSelectControl from './TreeSelectControl.vue'
import type { TreeSelectFieldProps } from './types'
import { treeSelectLocale } from './locale'
import {
  valueEvents,
  createDefaultOptions,
  isOptionValue,
  isOptionValueArray,
  optionValueType,
} from '@form-making/renderer/shared'

export type { TreeSelectFieldProps } from './types'

const { t } = useFieldLocale(treeSelectLocale)

export const treeSelectField = defineField<TreeSelectFieldProps>({
  type: 'treeSelect',
  title: t('title'),
  icon: { kind: 'component', component: FolderTree },
  component: TreeSelectControl,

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
    name: 'treeSelect',
    meta: { label: t('title') },
    props: {
      options: createDefaultOptions((index) => t('option', { index })),
      optionsMode: undefined,
      optionsSource: undefined,
      placeholder: undefined,
      clearable: false,
      filterable: undefined,
      multiple: false,
      treeDefaultExpandAll: false,
      treeLine: false,
      maxTagCount: undefined,
      placement: undefined,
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
      placeholder: { label: t('props.placeholder'), setter: 'text' },
      clearable: { label: t('props.clearable'), setter: 'boolean' },
      filterable: { label: t('props.filterable'), setter: 'boolean' },
      multiple: { label: t('props.multiple'), setter: 'boolean' },
      treeDefaultExpandAll: { label: t('props.treeDefaultExpandAll'), setter: 'boolean' },
      treeLine: { label: t('props.treeLine'), setter: 'boolean' },
      maxTagCount: {
        label: t('props.maxTagCount'),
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
      virtual: { label: t('props.virtual'), setter: 'boolean' },
      bordered: { label: t('props.bordered'), setter: 'boolean' },
      readonly: { label: t('props.readonly'), setter: 'boolean' },
      size: { visible: false },
    },
    validatorsConfig: { required: true, custom: true },
  },
})

export { default as TreeSelectControl } from './TreeSelectControl.vue'
