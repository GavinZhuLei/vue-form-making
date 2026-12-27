import { methods } from '../../controlMethods'
import { defineField, useFieldLocale } from '@form-making/core'
import {
  focusValueEvents,
  isOptionValueArray,
  isOptionValue,
  optionValueType,
} from '@form-making/renderer/shared'
import { ListTree } from 'lucide-vue-next'
import CascaderControl from './CascaderControl.vue'
import type { CascaderFieldProps } from './types'
import { cascaderLocale } from './locale'
import CascaderPrint from './CascaderPrint.vue'

export type { CascaderFieldProps } from './types'

const { t } = useFieldLocale(cascaderLocale)

export const cascaderField = defineField<CascaderFieldProps>({
  type: 'cascader',
  title: t('title'),
  icon: { kind: 'component', component: ListTree },
  component: CascaderControl,
  printComponent: CascaderPrint,

  valueType: (field) =>
    field.props?.multiple ||
    field.props?.emitPath !== false ||
    field.props?.optionsMode === 'dataSource'
      ? 'object'
      : optionValueType(field.props?.options),

  validateValue: (value, field) =>
    value === null ||
    (field.props?.multiple && field.props?.emitPath !== false
      ? Array.isArray(value) && value.every(isOptionValueArray)
      : field.props?.multiple || field.props?.emitPath !== false
        ? isOptionValueArray(value)
        : isOptionValue(value)),

  events: focusValueEvents,
  defaultSchema: {
    name: 'cascader',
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
      emitPath: true,
      showAllLevels: true,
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
      getCheckedNodes: {
        ...methods.getCheckedNodes,
        parameters: [methods.getCheckedNodes.parameters[0]],
      },
      togglePopperVisible: methods.togglePopperVisible,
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
      emitPath: { label: t('props.emitPath'), setter: 'boolean' },
      showAllLevels: { label: t('props.showAllLevels'), setter: 'boolean' },
      defaultValue: {
        setterProps: {
          allowPrimitives: ({ field }) =>
            field.props?.multiple !== true && field.props?.emitPath === false,
        },
      },
    },
    validatorsConfig: { required: true, custom: true },
  },
})
