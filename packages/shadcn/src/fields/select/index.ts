import { methods } from '../../controlMethods'
import { ChevronsUpDown } from 'lucide-vue-next'
import { defineField, useFieldLocale, type PanelConfigContext } from '@form-making/core'
import {
  optionValueType,
  isOptionValue,
  isOptionValueArray,
  focusValueEvents,
} from '@form-making/renderer/shared'
import type { SelectMode } from '@form-making/ui'
import SelectControl from './SelectControl.vue'
import { selectLocale } from './locale'

export interface SelectOption {
  label: string
  value: string | number
  disabled?: boolean
}

export interface SelectFieldProps {
  options?: SelectOption[]
  placeholder?: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  /** 不传时为单选；multiple 与 tags 模式使用数组值。 */
  mode?: SelectMode | null
  clearable?: boolean
  /** 多选数量上限；0 表示不限制。 */
  maxCount?: number
  /** trigger 内直接展示的标签数量。 */
  maxTagCount?: number
  /** tags 模式下自动创建标签的分隔符。 */
  tokenSeparators?: string[]
  defaultValue?: string | number | Array<string | number> | null
}

const { t } = useFieldLocale(selectLocale)

function isNonSingleMode({ field }: PanelConfigContext): boolean {
  return field.props?.mode === 'multiple' || field.props?.mode === 'tags'
}

/**
 * options 的属性面板 setter 与默认 `opts` 分区由 designer 的内置注册表提供；
 * 填写时使用节点已保存的属性，创建模板不参与回填。
 */
export const selectField = defineField<SelectFieldProps>({
  type: 'select',

  validateValue: (value, field) =>
    value === null ||
    (field.props?.mode === 'multiple' || field.props?.mode === 'tags'
      ? isOptionValueArray(value)
      : isOptionValue(value)),

  valueType: (field) =>
    field.props?.mode === 'multiple' || field.props?.mode === 'tags'
      ? 'object'
      : optionValueType(field.props?.options),

  title: t('title'),
  icon: { kind: 'component', component: ChevronsUpDown },
  component: SelectControl,
  events: focusValueEvents,
  defaultSchema: {
    name: 'select',
    meta: {
      label: t('title'),
    },
    props: {
      placeholder: t('placeholder'),
      options: [],
      mode: null,
      clearable: false,
      maxCount: 0,
      maxTagCount: 1,
      tokenSeparators: [],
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
            field.props?.mode !== 'multiple' && field.props?.mode !== 'tags',
        },
      },
      options: { setterProps: { showDescription: false } },
      placeholder: { label: t('props.placeholder') },
      mode: {
        label: t('props.mode'),
        setter: 'enum',
        setterProps: {
          options: [
            { label: t('modes.single'), value: null },
            { label: t('modes.multiple'), value: 'multiple' },
            { label: t('modes.tags'), value: 'tags' },
          ],
        },
      },
      clearable: {
        label: t('props.clearable'),
        disabled: isNonSingleMode,

        normalize: (context) => (isNonSingleMode(context) ? true : context.value),
      },
      maxCount: {
        label: t('props.maxCount'),
        visible: isNonSingleMode,
      },
      maxTagCount: {
        label: t('props.maxTagCount'),
        visible: isNonSingleMode,
      },
      tokenSeparators: { label: t('props.tokenSeparators'), visible: false },
    },
    validatorsConfig: {
      required: true,
      custom: true,
    },
  },
})

export { default as SelectControl } from './SelectControl.vue'
