import { methods } from '../../controlMethods'
import { Palette } from 'lucide-vue-next'
import { defineField, useFieldLocale } from '@form-making/core'
import { ColorPicker, type ColorPickerFormat, type ColorPickerSize } from '@form-making/ui'
import ColorPickerControl from './ColorPickerControl.vue'
import { colorPickerLocale } from './locale'
import { valueEvents } from '@form-making/renderer/shared'

export interface ColorPickerFieldProps {
  format?: ColorPickerFormat
  allowClear?: boolean
  disabledAlpha?: boolean
  disabledFormat?: boolean
  showText?: boolean
  showArrow?: boolean
  showPreview?: boolean
  size?: ColorPickerSize
  /** 颜色默认值，清空后可在填写时恢复为空值。 */
  defaultValue?: string
}

const { t } = useFieldLocale(colorPickerLocale)

/**
 * 颜色选择器字段.
 *
 * - 颜色以规范化后的 HEX 字符串保存到 model.
 * - format / allowClear 等选项来自字段 props；公共 disabled 仍由 FieldNode.state.disabled
 *   统一控制，不写入 props.
 */
export const colorPickerField = defineField<ColorPickerFieldProps>({
  type: 'colorPicker',
  title: t('title'),
  icon: { kind: 'component', component: Palette },
  component: ColorPickerControl,
  events: valueEvents,
  defaultSchema: {
    name: 'colorPicker',
    meta: {
      label: t('title'),
    },
    props: {
      format: 'hex',
      disabledFormat: false,
      showText: true,
      allowClear: false,
      defaultValue: '#1677ff',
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
      format: {
        label: t('props.format'),
        setter: 'enum',
        setterProps: {
          options: [
            { label: t('format.hex'), value: 'hex' },
            { label: t('format.rgb'), value: 'rgb' },
            { label: t('format.hsb'), value: 'hsb' },
          ],
        },
      },
      disabledFormat: { label: t('props.disabledFormat') },
      showText: { label: t('props.showText') },
      allowClear: { label: t('props.allowClear') },
      defaultValue: {
        label: t('props.defaultValue'),
        setter: ColorPicker,
        setterProps: {
          allowClear: true,
          showText: true,
          size: 'sm',
        },
      },
    },
    validatorsConfig: {
      required: true,
      custom: true,
    },
  },
})

export { default as ColorPickerControl } from './ColorPickerControl.vue'
