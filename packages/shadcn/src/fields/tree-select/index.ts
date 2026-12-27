import { methods } from '../../controlMethods'
import { FolderTree } from 'lucide-vue-next'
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
import type { TreeNode } from '@form-making/ui'
import TreeSelectControl from './TreeSelectControl.vue'
import { treeSelectLocale } from './locale'

export interface TreeSelectFieldProps {
  options?: TreeNode[]
  optionsMode?: 'dataSource'
  optionsSource?: OptionsDataSource
  items?: TreeNode[]
  placeholder?: string
  multiple?: boolean
  checkStrictly?: boolean
  filterable?: boolean
  clearable?: boolean
  showIcon?: boolean
  defaultExpandAll?: boolean
  maxTagCount?: number
  defaultValue?: string | number | Array<string | number> | null
}

const { t } = useFieldLocale(treeSelectLocale)

function isMultiple({ field }: PanelConfigContext): boolean {
  return field.props?.multiple === true
}

export const treeSelectField = defineField<TreeSelectFieldProps>({
  type: 'treeSelect',

  validateValue: (value, field) =>
    value === null ||
    (field.props?.multiple === true ? isOptionValueArray(value) : isOptionValue(value)),

  valueType: (field) =>
    field.props?.multiple === true
      ? 'object'
      : field.props?.optionsMode === 'dataSource'
        ? 'object'
        : optionValueType(field.props?.options ?? field.props?.items),

  title: t('title'),
  icon: { kind: 'component', component: FolderTree },
  component: TreeSelectControl,
  events: focusValueEvents,
  defaultSchema: {
    name: 'treeSelect',
    meta: { label: t('title') },
    props: {
      options: [],
      optionsMode: 'dataSource',
      optionsSource: { dataSourceId: '', mapping: { label: '', value: '', children: '' } },
      placeholder: t('placeholder'),
      multiple: false,
      checkStrictly: false,
      maxTagCount: 1,
      filterable: false,
      clearable: false,
      showIcon: true,
      defaultExpandAll: false,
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
        setterProps: { allowPrimitives: ({ field }) => field.props?.multiple !== true },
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
      filterable: { label: t('props.filterable') },
      clearable: { label: t('props.clearable') },
      showIcon: { label: t('props.showIcon') },
      defaultExpandAll: { label: t('props.defaultExpandAll') },
    },
    validatorsConfig: { required: true, custom: true },
  },
})

export { default as TreeSelectControl } from './TreeSelectControl.vue'
