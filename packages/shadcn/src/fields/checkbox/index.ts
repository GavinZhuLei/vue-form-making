import { CheckSquare } from 'lucide-vue-next'
import { defineField, useFieldLocale } from '@form-making/core'
import CheckboxControl from './CheckboxControl.vue'
import CheckboxPrint from './CheckboxPrint.vue'
import { checkboxLocale } from './locale'
import { valueEvents } from '@form-making/renderer/shared'

export interface CheckboxFieldProps {
  /** 勾选框右侧文字 (如 "同意条款"). */
  label?: string
  /** 勾选框下方的描述说明. */
  description?: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  /** 单勾选框默认值; boolean. 由属性面板内置 defaultValue setter (BooleanSetter) 暴露. */
  defaultValue?: boolean
}

const { t } = useFieldLocale(checkboxLocale)

/**
 * 单个勾选框字段 (boolean).
 *
 * - 与 checkboxGroup 区别: 单一 boolean 声明, 用于 "同意条款 / 订阅" 等场景.
 * - label: 勾选框右侧文字 (具体勾选声明); 与 meta.label (FormItem 外层标题) 不同.
 * - description: 勾选框下方描述说明; 与 meta.description (FormItem 标题下方字段级说明) 不同.
 * - defaultValue 是 boolean, 内置 BooleanSetter 自动接入属性面板.
 * - 唯一有意义的校验是 required (用于强制勾选, 如 "必须同意条款").
 */
export const checkboxField = defineField<CheckboxFieldProps>({
  type: 'checkbox',
  valueType: 'boolean',
  title: t('title'),
  icon: { kind: 'component', component: CheckSquare },
  component: CheckboxControl,
  printComponent: CheckboxPrint,
  events: valueEvents,
  defaultSchema: {
    name: 'checkbox',
    meta: {
      label: t('title'),
    },
    props: {
      label: t('label'),
      description: t('description'),
      defaultValue: false,
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    propsConfig: {
      label: { label: t('props.label') },
      description: { label: t('props.description') },
    },
    validatorsConfig: {
      required: true,
      custom: true,
    },
  },
})

export { default as CheckboxControl } from './CheckboxControl.vue'
