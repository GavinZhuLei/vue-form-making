import { methods } from '../../controlMethods'
import { defineField, useFieldLocale } from '@form-making/core'
import {
  focusValueEvents,
  isOptionValueArray,
  isOptionValue,
  optionValueType,
} from '@form-making/renderer/shared'
import { ChevronsUpDown } from 'lucide-vue-next'
import SelectControl from './SelectControl.vue'
import type { SelectFieldProps } from './types'
import { selectLocale } from './locale'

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

  events: focusValueEvents,
  defaultSchema: {
    name: 'select',
    meta: { label: t('title') },
    props: {
      options: [],
      placeholder: t('placeholder'),
      clearable: false,
      filterable: false,
      multiple: false,
      maxCount: 0,
      collapseTags: false,
      maxTagCount: 1,
      defaultValue: null,
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    methodsConfig: { focus: methods.focus, blur: methods.blur },
    propsConfig: {
      options: { label: '', section: 'opts', setterProps: { showDescription: false } },
      placeholder: { label: t('props.placeholder'), setter: 'text' },
      clearable: { label: t('props.clearable'), setter: 'boolean' },
      filterable: { label: t('props.filterable'), setter: 'boolean' },
      multiple: { label: t('props.multiple'), setter: 'boolean' },
      maxCount: {
        label: t('props.maxCount'),
        setter: 'number',
        setterProps: { min: 0, integer: true },

        visible: ({ field }) => field.props?.multiple === true,
      },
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
      defaultValue: {
        setterProps: { allowPrimitives: ({ field }) => field.props?.multiple !== true },
      },
    },
    validatorsConfig: { required: true, custom: true },
  },
})
