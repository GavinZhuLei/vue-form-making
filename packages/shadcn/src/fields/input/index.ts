import { methods } from '../../controlMethods'
import { TextCursorInput } from 'lucide-vue-next'
import { defineField, useFieldLocale } from '@form-making/core'
import InputControl from './InputControl.vue'
import { Switch, type AutosizeProp } from '@form-making/ui'
import { inputLocale } from './locale'
import { focusValueEvents } from '@form-making/renderer/shared'

export interface InputFieldProps {
  type?: 'text' | 'password' | 'textarea'
  placeholder?: string
  maxLength?: number
  minLength?: number
  clearable?: boolean
  showCount?: boolean
  autofocus?: boolean
  rows?: number
  autosize?: AutosizeProp
  readonly?: boolean
  size?: 'xs' | 'sm' | 'md' | 'lg'
  /** 非 textarea: 左侧前缀文字. */
  inlineStart?: string
  /** 非 textarea: 右侧后缀文字. */
  inlineEnd?: string
  /** textarea: 顶部说明文字. */
  blockStart?: string
  /** textarea: 底部说明文字. */
  blockEnd?: string
  defaultValue?: string
}

const { t } = useFieldLocale(inputLocale)

/**
 * 文本字段. 覆盖最常见的字符串输入; type 可切换到 password / textarea.
 * inlineStart/inlineEnd (非 textarea) 与 blockStart/blockEnd (textarea) 暴露前后缀文字,
 * 由 @form-making/ui 的 Input 内部以 InputGroup 形态渲染.
 */
export const inputField = defineField<InputFieldProps>({
  type: 'input',
  title: t('title'),
  icon: { kind: 'component', component: TextCursorInput },
  component: InputControl,
  events: focusValueEvents,
  defaultSchema: {
    name: 'input',
    meta: {
      label: t('title'),
    },
    props: {
      placeholder: t('placeholder'),
      type: 'text',
      clearable: false,
      showCount: false,
      maxLength: undefined,
      readonly: false,
      inlineStart: '',
      inlineEnd: '',
      blockStart: '',
      blockEnd: '',
      defaultValue: '',
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    methodsConfig: {
      focus: methods.focus,
      blur: methods.blur,
      select: methods.select,
      clear: methods.clear,
    },
    propsConfig: {
      placeholder: { label: t('props.placeholder') },
      type: {
        label: t('props.password'),
        setter: Switch,
        setterProps: { trueValue: 'password', falseValue: 'text' },
      },
      clearable: { label: t('props.clearable') },
      showCount: { label: t('props.showCount') },
      maxLength: {
        label: t('props.maxLength'),
        setter: 'number',
        setterProps: { min: 1, integer: true },
      },
      readonly: { label: t('props.readonly') },
      inlineStart: { label: t('props.inlineStart') },
      inlineEnd: { label: t('props.inlineEnd') },
      // inputField 保留 textarea 兼容能力，但“单行文本”物料只暴露 inline addon；
      // 多行文本的 block addon 由独立 textareaField 配置。
      blockStart: { visible: false },
      blockEnd: { visible: false },
    },
    validatorsConfig: {
      required: true,
      minLength: true,
      maxLength: true,
      pattern: true,
      custom: true,
    },
  },
})

export { default as InputControl } from './InputControl.vue'
