import { methods } from '../../controlMethods'
import { ListTree } from 'lucide-vue-next'
import {
  defineField,
  useFieldLocale,
  type OptionsDataSource,
  type PanelConfigContext,
} from '@form-making/core'
import {
  focusValueEvents,
  optionValueType,
  isOptionValue,
  isOptionValueArray,
} from '@form-making/renderer/shared'
import type { CascaderOption } from '@form-making/ui'
import CascaderControl from './CascaderControl.vue'
import CascaderPrint from './CascaderPrint.vue'
import { cascaderLocale } from './locale'

export interface CascaderFieldProps {
  options?: CascaderOption[]
  optionsMode?: 'dataSource'
  optionsSource?: OptionsDataSource
  placeholder?: string
  multiple?: boolean
  emitPath?: boolean
  checkStrictly?: boolean
  changeOnSelect?: boolean
  filterable?: boolean
  clearable?: boolean
  maxTagCount?: number
  defaultValue?: string | number | Array<string | number> | Array<Array<string | number>> | null
}

const { t } = useFieldLocale(cascaderLocale)

function isMultiple({ field }: PanelConfigContext): boolean {
  return field.props?.multiple === true
}

function isSingle(context: PanelConfigContext): boolean {
  return !isMultiple(context)
}

export const cascaderField = defineField<CascaderFieldProps>({
  type: 'cascader',

  validateValue: (value, field) => {
    if (value === null) return true
    if (field.props?.multiple === true && field.props?.emitPath !== false)
      return Array.isArray(value) && value.every(isOptionValueArray)

    return field.props?.multiple === true || field.props?.emitPath !== false
      ? isOptionValueArray(value)
      : isOptionValue(value)
  },

  valueType: (field) =>
    field.props?.multiple === true || field.props?.emitPath !== false
      ? 'object'
      : field.props?.optionsMode === 'dataSource'
        ? 'object'
        : optionValueType(field.props?.options),

  title: t('title'),
  icon: { kind: 'component', component: ListTree },
  component: CascaderControl,
  printComponent: CascaderPrint,
  events: focusValueEvents,
  defaultSchema: {
    name: 'cascader',
    meta: { label: t('title') },
    props: {
      options: [],
      optionsMode: 'dataSource',
      optionsSource: { dataSourceId: '', mapping: { label: '', value: '', children: '' } },
      placeholder: t('placeholder'),
      multiple: false,
      checkStrictly: false,
      maxTagCount: 1,
      changeOnSelect: false,
      emitPath: true,
      filterable: false,
      clearable: false,
      defaultValue: undefined,
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    methodsConfig: {
      focus: methods.focus,
      blur: methods.blur,
      open: methods.open,
      close: methods.close,
    },
    propsConfig: {
      defaultValue: {
        setterProps: {
          allowPrimitives: ({ field }) =>
            field.props?.multiple !== true && field.props?.emitPath === false,
        },
      },
      options: {
        label: '',
        section: 'opts',
        setter: 'treeOptions',
      },
      placeholder: { label: t('props.placeholder') },
      multiple: { label: t('props.multiple') },
      checkStrictly: { label: t('props.checkStrictly'), visible: isMultiple },
      maxTagCount: {
        label: t('props.maxTagCount'),
        visible: isMultiple,
        setter: 'number',
        setterProps: { min: 0, integer: true },
      },
      changeOnSelect: { label: t('props.changeOnSelect'), visible: isSingle },
      emitPath: { label: t('props.emitPath') },
      filterable: { label: t('props.filterable') },
      clearable: { label: t('props.clearable') },
    },
    validatorsConfig: { required: true, custom: true },
  },
})

export { default as CascaderControl } from './CascaderControl.vue'
