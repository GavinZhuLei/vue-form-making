import { methods } from '../../controlMethods'
import { defineField, useFieldLocale } from '@form-making/core'
import {
  focusValueEvents,
  isOptionValueArray,
  isOptionValue,
  optionValueType,
} from '@form-making/renderer/shared'
import { FolderTree } from 'lucide-vue-next'
import TreeSelectControl from './TreeSelectControl.vue'
import type { TreeSelectFieldProps } from './types'
import { treeSelectLocale } from './locale'

export type { TreeSelectFieldProps } from './types'

const { t } = useFieldLocale(treeSelectLocale)

export const treeSelectField = defineField<TreeSelectFieldProps>({
  type: 'treeSelect',
  title: t('title'),
  icon: { kind: 'component', component: FolderTree },
  component: TreeSelectControl,

  valueType: (field) =>
    field.props?.multiple || field.props?.optionsMode === 'dataSource'
      ? 'object'
      : optionValueType(field.props?.options),

  validateValue: (value, field) =>
    value === null || (field.props?.multiple ? isOptionValueArray(value) : isOptionValue(value)),

  events: focusValueEvents,
  defaultSchema: {
    name: 'treeSelect',
    meta: { label: t('title') },
    props: {
      options: [],
      placeholder: t('placeholder'),
      clearable: false,
      filterable: false,
      multiple: false,
      checkStrictly: false,
      collapseTags: false,
      maxTagCount: 1,
      defaultExpandAll: false,
      optionsMode: 'dataSource',
      optionsSource: { dataSourceId: '', mapping: { label: '', value: '', children: '' } },
      defaultValue: null,
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    methodsConfig: {
      focus: methods.focus,
      blur: methods.blur,
      getCheckedKeys: methods.getCheckedKeys,
      getCheckedNodes: methods.getCheckedNodes,
      getCurrentKey: methods.getCurrentKey,
      getCurrentNode: methods.getCurrentNode,
    },
    propsConfig: {
      options: { label: '', section: 'opts', setter: 'treeOptions' },
      placeholder: { label: t('props.placeholder'), setter: 'text' },
      clearable: { label: t('props.clearable'), setter: 'boolean' },
      filterable: { label: t('props.filterable'), setter: 'boolean' },
      multiple: { label: t('props.multiple'), setter: 'boolean' },
      checkStrictly: { label: t('props.checkStrictly'), setter: 'boolean' },
      collapseTags: {
        label: t('props.collapseTags'),
        setter: 'boolean',

        visible: ({ field }) => field.props?.multiple === true,
      },
      maxTagCount: {
        label: t('props.maxTagCount'),
        setter: 'number',
        setterProps: { min: 1, integer: true },

        visible: ({ field }) => field.props?.multiple === true,
      },
      defaultExpandAll: { label: t('props.defaultExpandAll'), setter: 'boolean' },
      defaultValue: {
        setterProps: { allowPrimitives: ({ field }) => field.props?.multiple !== true },
      },
    },
    validatorsConfig: { required: true, custom: true },
  },
})
