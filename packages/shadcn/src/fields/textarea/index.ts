import { methods } from '../../controlMethods'
import { AlignLeft } from 'lucide-vue-next'
import { defineField, useFieldLocale } from '@form-making/core'
import TextareaControl from './TextareaControl.vue'
import type { AutosizeProp } from '@form-making/ui'
import { textareaLocale } from './locale'
import { focusValueEvents } from '@form-making/renderer/shared'

export interface TextareaFieldProps {
  placeholder?: string
  /** textarea 可见行数. 非 autosize 时为原生可见行数; autosize=true 时作为最大行数上限. */
  rows?: number
  /** 自适应高度. true: 基线 1 行随内容增高, rows 作上限; 传 {minRows, maxRows} 显式控制. */
  autosize?: AutosizeProp
  /** textarea 顶部说明文字. */
  blockStart?: string
  /** textarea 底部说明文字. */
  blockEnd?: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  clearable?: boolean
  showCount?: boolean
  maxLength?: number
  minLength?: number
  readonly?: boolean
  defaultValue?: string
}

const { t } = useFieldLocale(textareaLocale)

/**
 * 多行文本字段.
 *
 * - 复用 ui 层 <Input type="textarea"> 的全部能力, 固定 type='textarea'.
 * - 与 input 字段区别: 物料入口独立, 默认多行形态; 不暴露 inlineStart / inlineEnd
 *   (单行前缀文字, 与多行无关), 暴露 rows / autosize / blockStart / blockEnd 等多行专属 prop.
 * - autosize 一期在属性面板用 BooleanSetter (布尔模式: 基线 1 行随内容增高, rows 作上限);
 *   需要 minRows / maxRows 精细控制时, 可在 schema 里手写 autosize 对象.
 */
export const textareaField = defineField<TextareaFieldProps>({
  type: 'textarea',
  title: t('title'),
  icon: { kind: 'component', component: AlignLeft },
  component: TextareaControl,
  events: focusValueEvents,
  defaultSchema: {
    name: 'textarea',
    meta: {
      label: t('title'),
    },
    props: {
      placeholder: t('placeholder'),
      rows: 3,
      autosize: false,
      readonly: false,
      maxLength: undefined,
      showCount: false,
      clearable: false,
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
      rows: {
        label: t('props.rows'),
        setter: 'number',
        setterProps: {
          min: 1,
          integer: true,
        },
      },
      autosize: { label: t('props.autosize') },
      readonly: { label: t('props.readonly') },
      maxLength: {
        label: t('props.maxLength'),
        setter: 'number',
        setterProps: { min: 1, integer: true },
      },
      showCount: { label: t('props.showCount') },
      clearable: { label: t('props.clearable') },
      blockStart: { label: t('props.blockStart') },
      blockEnd: { label: t('props.blockEnd') },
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

export { default as TextareaControl } from './TextareaControl.vue'
