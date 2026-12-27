import { methods } from '../../controlMethods'
import { ToggleLeft } from 'lucide-vue-next'
import { defineField, useFieldLocale } from '@form-making/core'
import SwitchControl from './SwitchControl.vue'
import { switchLocale } from './locale'
import { valueEvents } from '@form-making/renderer/shared'

export interface SwitchFieldProps {
  /** 开关右侧文字 (如 "启用通知"). */
  label?: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  /** 开关默认值; boolean. 由属性面板内置 defaultValue setter (BooleanSetter) 暴露. */
  defaultValue?: boolean
}

const { t } = useFieldLocale(switchLocale)

/**
 * 开关字段 (boolean).
 *
 * - 与 checkbox 的区别: 视觉上是滑动开关, 更适合 "启用 / 关闭" 这类设置项,
 *   而 checkbox 更适合 "同意条款" 这类声明勾选. 数据模型两者一致 (boolean).
 * - label: 开关右侧文字; 与 meta.label (FormItem 外层标题) 不同.
 * - 控件自身的补充说明走 meta.helpText (帮助文案), 由 FormItem 统一渲染,
 *   不在此字段单独声明 description prop.
 * - defaultValue 是 boolean, 内置 BooleanSetter 自动接入属性面板.
 * - 唯一有意义的校验是 required.
 */
export const switchField = defineField<SwitchFieldProps>({
  type: 'switch',
  valueType: 'boolean',
  title: t('title'),
  icon: { kind: 'component', component: ToggleLeft },
  component: SwitchControl,
  events: valueEvents,
  defaultSchema: {
    name: 'switch',
    meta: {
      label: t('title'),
    },
    props: {
      label: t('label'),
      defaultValue: false,
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    methodsConfig: { focus: methods.focus, blur: methods.blur },
    propsConfig: {
      label: { label: t('props.label') },
    },
    validatorsConfig: {
      required: true,
      custom: true,
    },
  },
})

export { default as SwitchControl } from './SwitchControl.vue'
